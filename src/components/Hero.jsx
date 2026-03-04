import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section id="home" className={styles.heroSection}>
            {/* Dark gradient overlay on image */}
            <div className={styles.imageOverlay}>
                <img src="/hero.png" alt="Zinat Janseva Pratisthan Hospital Building" className={styles.bgImage} />
                <div className={styles.gradientMask}></div>
            </div>

            <div className="container">
                <div className={styles.content}>
                    <div className={`${styles.textBlock} animate-fade-in-up`}>
                        <span className={styles.badge}>Sewa Hi Dharm Hai</span>
                        <h1 className={styles.title}>
                            Empowering Communities,<br />
                            <span className={styles.highlight}>Saving Lives</span>
                        </h1>
                        <p className={styles.subtitle}>
                            Zinat Janseva Pratisthan, Latur. Dedicated to serving the community through healthcare, education, and cultural enrichment in Maharashtra, India.
                        </p>

                        <div className={styles.buttonGroup}>
                            <a href="#services" className="btn-primary">Our Services</a>
                            <a href="#contact" className={styles.outlineBtn}>Contact Us</a>
                        </div>

                        <div className={styles.taxExemptionBanner}>
                            <span className={styles.taxExemptionBadge}>80G Certified</span>
                            <p>All donations are eligible for tax exemption under section 80G of the Income Tax Act.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Subtle bottom curve/fade */}
            <div className={styles.bottomFade}></div>
        </section>
    );
};

export default Hero;
