import { ArrowRight, ChevronDown } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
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

            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                <div className={styles.content}>
                    <p className={`${styles.kicker} ${styles.stagger1}`}>
                        Sewa Hi Dharm Hai · Latur, Maharashtra
                    </p>
                    <h1 className={`${styles.title} ${styles.stagger2}`}>
                        Compassionate care,<br />
                        built for <span className={styles.highlight}>every family.</span>
                    </h1>
                    <p className={`${styles.subtitle} ${styles.stagger3}`}>
                        Zinat Janseva Pratisthan provides subsidized MRI and CT diagnostics, community health camps, and educational programs across Latur.
                    </p>

                    <div className={`${styles.buttonGroup} ${styles.stagger4}`}>
                        <a href="#services" className="btn-primary">
                            <span>Our Services</span>
                            <ArrowRight size={17} />
                        </a>
                        <a href="#contact" className={styles.outlineBtn}>Contact Us</a>
                    </div>

                    <div className={`${styles.trustStrip} ${styles.stagger5}`}>
                        <span className={styles.trustLabel}>80G Certified Trust</span>
                        <span className={styles.trustSep} aria-hidden="true">·</span>
                        <span>All donations eligible for tax exemption under Section 80G</span>
                    </div>
                </div>
            </div>

            <a href="#services" className={styles.scrollCue} aria-label="Scroll to services">
                <span>Explore</span>
                <ChevronDown size={16} />
            </a>

            <div className={styles.bottomFade} />
        </section>
    );
};

export default Hero;
