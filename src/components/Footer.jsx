import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Footer.module.css';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { db } from '../supabase';
import BrandCrest from './ui/BrandCrest';

const Footer = () => {
    const { t } = useLanguage();
    const location = useLocation();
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

    const handleSectionClick = (e, targetId) => {
        if (location.pathname === '/') {
            e.preventDefault();
            const el = document.getElementById(targetId);
            if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 74;
                window.scrollTo({ top, behavior: 'smooth' });
                window.history.pushState(null, '', `#${targetId}`);
            }
        }
    };

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerTop}`}>
                <div className={styles.grid}>
                    <div className={styles.brandCol}>
                        <div className={styles.brand}>
                            <BrandCrest size={44} variant="light" />
                            <h2>{footerData.orgName || 'Zinat Janseva Pratisthan'}</h2>
                        </div>
                        <p className={styles.missionText}>
                            {footerData.tagline || t('footer.tagline')}
                        </p>
                        <div className={styles.socialLinks}>
                            <Link to="/#contact" onClick={(e) => handleSectionClick(e, 'contact')} aria-label="Facebook"><Facebook size={18} /></Link>
                            <Link to="/#contact" onClick={(e) => handleSectionClick(e, 'contact')} aria-label="Twitter"><Twitter size={18} /></Link>
                            <Link to="/#contact" onClick={(e) => handleSectionClick(e, 'contact')} aria-label="Instagram"><Instagram size={18} /></Link>
                            <Link to="/#contact" onClick={(e) => handleSectionClick(e, 'contact')} aria-label="LinkedIn"><Linkedin size={18} /></Link>
                        </div>
                    </div>

                    <div className={styles.linkCol}>
                        <h3>{t('footer.quickLinks')}</h3>
                        <ul>
                            <li><Link to="/#home" onClick={(e) => handleSectionClick(e, 'home')}>{navLabels.home || t('nav.home')}</Link></li>
                            <li><Link to="/#services" onClick={(e) => handleSectionClick(e, 'services')}>{navLabels.services || t('nav.services')}</Link></li>
                            <li><Link to="/#gallery" onClick={(e) => handleSectionClick(e, 'gallery')}>{navLabels.gallery || t('nav.gallery')}</Link></li>
                            <li><Link to="/#testimonials" onClick={(e) => handleSectionClick(e, 'testimonials')}>{navLabels.testimonials || t('nav.testimonials')}</Link></li>
                            <li><Link to="/#team" onClick={(e) => handleSectionClick(e, 'team')}>{navLabels.team || t('nav.team')}</Link></li>
                            <li><Link to="/#contact" onClick={(e) => handleSectionClick(e, 'contact')}>{navLabels.contact || t('nav.contact')}</Link></li>
                        </ul>
                    </div>

                    <div className={styles.linkCol}>
                        <h3>Programs</h3>
                        <ul>
                            <li><Link to="/#services" onClick={(e) => handleSectionClick(e, 'services')}>Healthcare (MRI / CT)</Link></li>
                            <li><Link to="/#services" onClick={(e) => handleSectionClick(e, 'services')}>Health Awareness</Link></li>
                            <li><Link to="/#services" onClick={(e) => handleSectionClick(e, 'services')}>Women Empowerment</Link></li>
                            <li><Link to="/#services" onClick={(e) => handleSectionClick(e, 'services')}>Cultural Education</Link></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className={styles.footerBottom}>
                <div className={`container ${styles.bottomContent}`}>
                    <p>{footerData.copyright || t('footer.copyright')}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
