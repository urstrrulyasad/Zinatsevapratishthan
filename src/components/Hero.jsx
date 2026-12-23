import { useState } from 'react';
import styles from './Hero.module.css';

const DEFAULT_FOUNDER = {
    name: 'Dr. Nisar Shaikh',
    role: 'President and Founder',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=900',
};

const Hero = ({ founder = DEFAULT_FOUNDER }) => {
    const [portraitFailed, setPortraitFailed] = useState(false);
    const activeFounder = founder || DEFAULT_FOUNDER;

    return (
        <section id="home" className={styles.heroSection}>
            <div className={styles.imageOverlay}>
                <img
                    src="/hero.png"
                    alt="Zinat Janseva Pratisthan community healthcare center in Latur"
                    className={styles.bgImage}
                    referrerPolicy="no-referrer"
                />
                <div className={styles.gradientMask} />
            </div>

            <div className={`container ${styles.heroContainer}`}>
                <div className={styles.heroGrid}>
                    <div className={styles.content}>
                        <span className={`${styles.topEyebrow} ${styles.stagger1}`}>
                            Zinat Janseva Pratisthan, Latur
                        </span>
                        <h1 className={`${styles.title} ${styles.stagger2}`}>
                            {activeFounder.name || 'Dr. Nisar Shaikh'}
                        </h1>
                        <p className={`${styles.roleSubtitle} ${styles.stagger2}`}>
                            {activeFounder.role || 'President and Founder'}
                        </p>
                        <p className={`${styles.subtitle} ${styles.stagger3}`}>
                            Join us in our mission to serve the Latur community. Discover our impactful healthcare, diagnostic, and educational initiatives.
                        </p>

                        <div className={`${styles.buttonGroup} ${styles.stagger4}`}>
                            <a href="#team" className={styles.navyBtn}>
                                About the Founder
                            </a>
                            <a href="#services" className={styles.goldBtn}>
                                Our Impact
                            </a>
                        </div>

                        <div className={`${styles.trustStrip} ${styles.stagger5}`}>
                            <span className={styles.trustLabel}>80G Certified Trust</span>
                            <span className={styles.trustSep} aria-hidden="true">·</span>
                            <span>All donations eligible for tax exemption under Section 80G</span>
                        </div>
                    </div>

                    {!portraitFailed && activeFounder.image && (
                        <div className={`${styles.portraitColumn} ${styles.stagger3}`}>
                            <div className={styles.portraitFrame}>
                                <img
                                    src={activeFounder.image}
                                    alt={`${activeFounder.name || 'Dr. Nisar Shaikh'}, ${activeFounder.role || 'President and Founder'}`}
                                    className={styles.portraitImage}
                                    referrerPolicy="no-referrer"
                                    onError={() => setPortraitFailed(true)}
                                />
                                <div className={styles.portraitFade} aria-hidden="true" />
                                <div className={styles.portraitCaption}>
                                    <span className={styles.captionName}>{activeFounder.name}</span>
                                    <span className={styles.captionRole}>{activeFounder.role}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.bottomFade} />
        </section>
    );
};

export default Hero;
