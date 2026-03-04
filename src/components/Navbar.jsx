import { Heart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useLanguage } from '../context/LanguageContext';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [donateConfig, setDonateConfig] = useState({ text: '', link: '/donate' });
    const [navLabels, setNavLabels] = useState({});
    const location = useLocation();
    const { lang, setLang, t, SUPPORTED_LANGS, LANGUAGES } = useLanguage();

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const snap = await getDoc(doc(db, 'settings', 'global'));
                if (snap.exists()) {
                    const data = snap.data();
                    if (data.donate) setDonateConfig(data.donate);
                    if (data.navLabels) setNavLabels(data.navLabels);
                }
            } catch (err) {
                console.error('Failed to load global settings', err);
            }
        };
        fetchSettings();
    }, []);

    useEffect(() => {
        if (location.pathname !== '/') {
            setActiveSection('');
            return;
        }

        const handleScroll = () => {
            const sections = ['home', 'services', 'gallery', 'testimonials', 'team', 'contact'];
            let current = 'home';
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 150 && rect.bottom >= 150) {
                        current = section;
                        break;
                    }
                }
            }
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname]);

    const handleNavClick = (e, targetId) => {
        if (location.pathname === '/') {
            e.preventDefault();
            const element = document.getElementById(targetId);
            if (element) {
                const navHeight = 80;
                const elementPosition = element.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({ top: elementPosition - navHeight, behavior: 'smooth' });
                window.history.pushState(null, '', `#${targetId}`);
                setActiveSection(targetId);
            }
        }
    };

    const donateText = donateConfig.text || t('nav.donate');
    const donateLink = donateConfig.link || '/donate';
    const isExternalLink = donateLink.startsWith('http');

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <div className={styles.brand}>
                    <div className={styles.iconContainer}>
                        <Heart size={24} className={styles.logoIcon} strokeWidth={2.5} />
                    </div>
                    <h1>Zinat Janseva Pratisthan</h1>
                </div>

                <div className={styles.navMenu}>
                    <Link to="/#home" className={activeSection === 'home' ? styles.activeLink : ''} onClick={(e) => handleNavClick(e, 'home')}>{navLabels.home || t('nav.home')}</Link>
                    <Link to="/#services" className={activeSection === 'services' ? styles.activeLink : ''} onClick={(e) => handleNavClick(e, 'services')}>{navLabels.services || t('nav.services')}</Link>
                    <Link to="/#gallery" className={activeSection === 'gallery' ? styles.activeLink : ''} onClick={(e) => handleNavClick(e, 'gallery')}>{navLabels.gallery || t('nav.gallery')}</Link>
                    <Link to="/#testimonials" className={activeSection === 'testimonials' ? styles.activeLink : ''} onClick={(e) => handleNavClick(e, 'testimonials')}>{navLabels.testimonials || t('nav.testimonials')}</Link>
                    <Link to="/#team" className={activeSection === 'team' ? styles.activeLink : ''} onClick={(e) => handleNavClick(e, 'team')}>{navLabels.team || t('nav.team')}</Link>
                    <Link to="/#contact" className={`${styles.contactLink} ${activeSection === 'contact' ? styles.activeLink : ''}`} onClick={(e) => handleNavClick(e, 'contact')}>{navLabels.contact || t('nav.contact')}</Link>
                </div>

                <div className={styles.actions}>

                    {isExternalLink ? (
                        <a href={donateLink} target="_blank" rel="noopener noreferrer" className={`btn-primary ${styles.donateBtn}`}>
                            {donateText}
                        </a>
                    ) : (
                        <Link to={donateLink} className={`btn-primary ${styles.donateBtn}`}>
                            {donateText}
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
