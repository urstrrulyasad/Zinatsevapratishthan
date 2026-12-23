import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { db } from '../supabase';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './ui/LanguageSwitcher';
import BrandCrest from './ui/BrandCrest';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [donateConfig, setDonateConfig] = useState({ text: '', link: '/donate' });
    const [navLabels, setNavLabels] = useState({});
    const location = useLocation();
    const { t } = useLanguage();

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data: res } = await db.from('settings').select('data').eq('id', 'global').single();
                if (res && res.data) {
                    const data = res.data;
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
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);

            if (location.pathname !== '/') {
                return;
            }

            const sections = ['home', 'services', 'gallery', 'testimonials', 'team', 'contact'];
            let current = 'home';
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 160 && rect.bottom >= 160) {
                        current = section;
                        break;
                    }
                }
            }
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname]);

    useEffect(() => {
        if (!mobileOpen) return;
        const onKey = (e) => {
            if (e.key === 'Escape') setMobileOpen(false);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [mobileOpen]);

    const handleNavClick = (e, targetId) => {
        setMobileOpen(false);
        if (location.pathname === '/') {
            e.preventDefault();
            const element = document.getElementById(targetId);
            if (element) {
                const navHeight = 74;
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
    const isHome = location.pathname === '/';

    const navItems = [
        { id: 'home', label: navLabels.home || t('nav.home') },
        { id: 'services', label: navLabels.services || t('nav.services') },
        { id: 'gallery', label: navLabels.gallery || t('nav.gallery') },
        { id: 'testimonials', label: navLabels.testimonials || t('nav.testimonials') },
        { id: 'team', label: navLabels.team || t('nav.team') },
        { id: 'contact', label: navLabels.contact || t('nav.contact') },
    ];

    return (
        <header className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ''}`}>
            <div className={styles.navContainer}>
                <Link to="/" className={styles.brand} onClick={() => setMobileOpen(false)}>
                    <BrandCrest size={42} className={styles.crest} />
                    <span className={styles.brandLockup}>
                        <span className={styles.brandName}>Zinat Janseva Pratisthan</span>
                        <span className={styles.brandDividerRow}>
                            <span className={styles.brandRule} aria-hidden="true" />
                            <span className={styles.brandCity}>Latur</span>
                            <span className={styles.brandRule} aria-hidden="true" />
                        </span>
                        <span className={styles.brandTagline}>Empowering Communities</span>
                    </span>
                </Link>

                <nav className={styles.navMenu} aria-label="Primary navigation">
                    {navItems.map((item) => (
                        <Link
                            key={item.id}
                            to={`/#${item.id}`}
                            className={`${styles.navLink} ${isHome && activeSection === item.id ? styles.activeLink : ''}`}
                            onClick={(e) => handleNavClick(e, item.id)}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className={styles.actions}>
                    <div className={styles.navLangWrap}>
                        <LanguageSwitcher variant="navbar" />
                    </div>

                    {isExternalLink ? (
                        <a
                            href={donateLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.donateBtn}
                        >
                            {donateText}
                        </a>
                    ) : (
                        <Link
                            to={donateLink}
                            className={styles.donateBtn}
                            onClick={() => setMobileOpen(false)}
                        >
                            {donateText}
                        </Link>
                    )}

                    <button
                        type="button"
                        className={`${styles.mobileToggle} ${mobileOpen ? styles.mobileToggleOpen : ''}`}
                        onClick={() => setMobileOpen((open) => !open)}
                        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <>
                    <div
                        className={styles.drawerBackdrop}
                        aria-hidden="true"
                        onClick={() => setMobileOpen(false)}
                    />
                    <div className={styles.mobileDrawer}>
                        <nav className={styles.mobileNav} aria-label="Mobile navigation">
                            {navItems.map((item) => (
                                <Link
                                    key={item.id}
                                    to={`/#${item.id}`}
                                    className={`${styles.mobileNavLink} ${isHome && activeSection === item.id ? styles.mobileActiveLink : ''}`}
                                    onClick={(e) => handleNavClick(e, item.id)}
                                >
                                    {item.label}
                                </Link>
                            ))}

                            <div className={styles.drawerDivider} />

                            <div className={styles.mobileLangWrap}>
                                <LanguageSwitcher variant="drawer" onSelect={() => setMobileOpen(false)} />
                            </div>

                            {isExternalLink ? (
                                <a
                                    href={donateLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.mobileDonateBtn}
                                >
                                    {donateText}
                                </a>
                            ) : (
                                <Link
                                    to={donateLink}
                                    className={styles.mobileDonateBtn}
                                    onClick={() => setMobileOpen(false)}
                                >
                                    {donateText}
                                </Link>
                            )}
                        </nav>
                    </div>
                </>
            )}
        </header>
    );
};

export default Navbar;
