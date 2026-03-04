import { useState, useEffect } from 'react';
import styles from './Footer.module.css';
import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

const Footer = () => {
    const { t } = useLanguage();
    const [footerData, setFooterData] = useState({});
    const [navLabels, setNavLabels] = useState({});

    useEffect(() => {
        const load = async () => {
            try {
                const snap = await getDoc(doc(db, 'settings', 'global'));
                if (snap.exists()) {
                    const data = snap.data();
                    if (data.footer) setFooterData(data.footer);
                    if (data.navLabels) setNavLabels(data.navLabels);
                }
            } catch (e) { /* use defaults */ }
        };
        load();
    }, []);

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerTop}`}>
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div className={styles.brandCol}>
                        <div className={styles.brand}>
                            <div className={styles.iconContainer}>
                                <Heart size={20} className={styles.logoIcon} strokeWidth={2.5} />
                            </div>
                            <h2>{footerData.orgName || 'Zinat Pratisthan'}</h2>
                        </div>
                        <p className={styles.missionText}>
                            {footerData.tagline || t('footer.tagline')}
                        </p>
                        <div className={styles.socialLinks}>
                            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links Column */}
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

                    {/* Contact Column */}
                    <div className={styles.linkCol}>
                        <h3>{t('footer.contactInfo')}</h3>
                        <ul>
                            <li><a href="#services">Healthcare (MRI/CT)</a></li>
                            <li><a href="#services">Health Awareness</a></li>
                            <li><a href="#services">Women Empowerment</a></li>
                            <li><a href="#services">Cultural Education</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className={styles.footerBottom}>
                <div className="container">
                    <div className={styles.bottomContent}>
                        <p>{footerData.copyright || t('footer.copyright')}</p>
                        <div className={styles.legalLinks}>
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
