import { useState, useEffect } from 'react';
import styles from './Footer.module.css';
import { Facebook, Twitter, Instagram, Linkedin, Heart, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../supabase';

const Footer = () => {
    const { t } = useLanguage();
    const [footerData, setFooterData] = useState({});
    const [navLabels, setNavLabels] = useState({});

    useEffect(() => {
        const load = async () => {
            try {
                const { data: res } = await db.from('settings').select('data').eq('id', 'global').single();
                if (res && res.data) {
                    const data = res.data;
                    if (data.footer) setFooterData(data.footer);
                    if (data.navLabels) setNavLabels(data.navLabels);
                }
            } catch { /* use defaults */ }
        };
        load();
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerTop}`}>
                <div className={styles.grid}>
                    <div className={styles.brandCol}>
                        <div className={styles.brand}>
                            <span className={styles.iconContainer} aria-hidden="true">
                                <Heart size={18} strokeWidth={2.4} />
                            </span>
                            <h2>{footerData.orgName || 'Zinat Janseva Pratisthan'}</h2>
                        </div>
                        <p className={styles.missionText}>
                            {footerData.tagline || t('footer.tagline')}
                        </p>
                        <div className={styles.socialLinks}>
                            <a href="#contact" aria-label="Facebook"><Facebook size={18} /></a>
                            <a href="#contact" aria-label="Twitter"><Twitter size={18} /></a>
                            <a href="#contact" aria-label="Instagram"><Instagram size={18} /></a>
                            <a href="#contact" aria-label="LinkedIn"><Linkedin size={18} /></a>
                        </div>
                    </div>

                    <div className={styles.linkCol}>
                        <h3>{t('footer.quickLinks')}</h3>
                        <ul>
                            <li><a href="#home">{navLabels.home || t('nav.home')}</a></li>
                            <li><a href="#services">{navLabels.services || t('nav.services')}</a></li>
                            <li><a href="#gallery">{navLabels.gallery || t('nav.gallery')}</a></li>
                            <li><a href="#testimonials">{navLabels.testimonials || t('nav.testimonials')}</a></li>
                            <li><a href="#team">{navLabels.team || t('nav.team')}</a></li>
                            <li><a href="#contact">{navLabels.contact || t('nav.contact')}</a></li>
                        </ul>
                    </div>

                    <div className={styles.linkCol}>
                        <h3>Programs</h3>
                        <ul>
                            <li><a href="#services">Healthcare (MRI / CT)</a></li>
                            <li><a href="#services">Health Awareness</a></li>
                            <li><a href="#services">Women Empowerment</a></li>
                            <li><a href="#services">Cultural Education</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className={styles.footerBottom}>
                <div className={`container ${styles.bottomContent}`}>
                    <p>{footerData.copyright || t('footer.copyright')}</p>
                    <button type="button" onClick={scrollToTop} className={styles.backToTop}>
                        <span>Back to top</span>
                        <ArrowUp size={15} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
