import { Link } from 'react-router-dom';
import {
    HeartPulse,
    GraduationCap,
    Handshake,
    Activity,
    Stethoscope,
    Users,
    MapPin,
    Phone,
    Facebook,
    Instagram,
    Twitter,
    Linkedin,
    Youtube,
    Mail,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import styles from './ImpactStrip.module.css';

const DEFAULT_CARDS = [
    {
        id: 'mri',
        title: 'Medical Services',
        description: 'Subsidized MRI and CT diagnostics delivered with compassion and modern care.',
        href: '#services',
        variant: 'navy',
        Icon: HeartPulse,
    },
    {
        id: 'programs',
        title: 'Health Programs',
        description: 'Community medical camps, awareness workshops, and preventive screenings.',
        href: '#services',
        variant: 'gold',
        Icon: GraduationCap,
    },
    {
        id: 'aid',
        title: 'Community Aid',
        description: 'Providing essential support, education, and welfare outreach across Latur.',
        href: '#contact',
        variant: 'navy',
        Icon: Handshake,
    },
];

const DEFAULT_UPDATES = [
    {
        title: 'Community health camp outreach and preventive screening in Latur.',
        image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=320',
        href: '#gallery',
    },
    {
        title: 'Subsidized diagnostic imaging and consultation care for families.',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=320',
        href: '#gallery',
    },
];

const DEFAULT_CONTACT = {
    address: 'In front of Deshmukh Hotel, Old Ausa Road, Latur',
    phone: '+91 9422071680 / 9209594611',
    email: 'zinatjansevapratisthan@gmail.com',
};

const ICON_SEQUENCE = [HeartPulse, GraduationCap, Handshake, Activity, Stethoscope, Users];

const scrollToTarget = (e, href) => {
    if (!href || !href.startsWith('#')) return;
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
        e.preventDefault();
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
    }
};

const ImpactStrip = ({ serviceItems = [], galleryItems = [], contactInfo = null }) => {
    const cards = (Array.isArray(serviceItems) && serviceItems.length >= 3
        ? serviceItems.slice(0, 3).map((item, idx) => ({
            id: item.id || `service-${idx}`,
            title: item.title || DEFAULT_CARDS[idx].title,
            description: item.description || DEFAULT_CARDS[idx].description,
            href: item.id ? `/service/${item.id}` : '#services',
            variant: idx === 1 ? 'gold' : 'navy',
            Icon: ICON_SEQUENCE[idx] || HeartPulse,
        }))
        : DEFAULT_CARDS);

    const updates = (() => {
        const fromGallery = Array.isArray(galleryItems)
            ? galleryItems
                .filter((g) => g && g.url)
                .slice(0, 2)
                .map((g, idx) => ({
                    title: (g.alt && g.alt.trim()) || DEFAULT_UPDATES[idx]?.title || 'Community healthcare initiative in Latur.',
                    image: g.url,
                    href: '#gallery',
                }))
            : [];

        if (fromGallery.length >= 2) return fromGallery;

        const fromServices = Array.isArray(serviceItems)
            ? serviceItems
                .filter((s) => s && s.image)
                .slice(0, 2 - fromGallery.length)
                .map((s) => ({
                    title: s.title || s.description || 'Subsidized diagnostic care in Latur.',
                    image: s.image,
                    href: '#services',
                }))
            : [];

        const combined = [...fromGallery, ...fromServices];
        return combined.length >= 2 ? combined.slice(0, 2) : DEFAULT_UPDATES;
    })();

    const contact = {
        address: contactInfo?.address || DEFAULT_CONTACT.address,
        phone: contactInfo?.phone || DEFAULT_CONTACT.phone,
        email: contactInfo?.email || DEFAULT_CONTACT.email,
    };

    const primaryTel = contact.phone.split('/')[0].replace(/[^\d+]/g, '');

    return (
        <section className={styles.band} aria-label="Core initiatives, updates, and contact information">
            <div className={styles.wrapper}>
                <ScrollReveal className={styles.deck}>
                    {cards.map((card) => {
                        const IconComponent = card.Icon;
                        const isRoute = card.href.startsWith('/');
                        const btnClass = `${styles.cardBtn} ${card.variant === 'gold' ? styles.cardBtnGold : styles.cardBtnNavy}`;

                        return (
                            <article key={card.id} className={styles.card}>
                                <div className={styles.cardHead}>
                                    <span className={styles.cardIcon} aria-hidden="true">
                                        <IconComponent size={32} strokeWidth={1.8} />
                                    </span>
                                    <h3 className={styles.cardTitle}>{card.title}</h3>
                                </div>
                                <p className={styles.cardDesc}>{card.description}</p>
                                {isRoute ? (
                                    <Link to={card.href} className={btnClass}>
                                        Learn More
                                    </Link>
                                ) : (
                                    <a
                                        href={card.href}
                                        onClick={(e) => scrollToTarget(e, card.href)}
                                        className={btnClass}
                                    >
                                        Learn More
                                    </a>
                                )}
                            </article>
                        );
                    })}

                    <aside className={styles.updatesColumn}>
                        <h3 className={styles.updatesHeading}>Latest Updates</h3>
                        <div className={styles.updatesList}>
                            {updates.map((item, idx) => (
                                <a
                                    key={`${item.image}-${idx}`}
                                    href={item.href}
                                    onClick={(e) => scrollToTarget(e, item.href)}
                                    className={styles.updateRow}
                                >
                                    <div className={styles.updateThumbWrap}>
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className={styles.updateThumb}
                                            loading="lazy"
                                            referrerPolicy="no-referrer"
                                        />
                                    </div>
                                    <span className={styles.updateText}>{item.title}</span>
                                </a>
                            ))}
                        </div>
                    </aside>
                </ScrollReveal>
            </div>

            {/* Bottom Institutional Utility Contact Strip matching the reference design */}
            <div className={styles.utilityBar}>
                <div className={`container ${styles.utilityInner}`}>
                    <a
                        href="#contact"
                        onClick={(e) => scrollToTarget(e, '#contact')}
                        className={styles.utilityItem}
                    >
                        <MapPin size={15} strokeWidth={2.2} aria-hidden="true" />
                        <span>{contact.address}</span>
                    </a>

                    <a
                        href={primaryTel ? `tel:${primaryTel}` : '#contact'}
                        className={`${styles.utilityItem} notranslate`}
                        translate="no"
                    >
                        <Phone size={15} strokeWidth={2.2} aria-hidden="true" />
                        <span>{contact.phone}</span>
                    </a>

                    <div className={styles.utilitySocials} aria-label="Social media">
                        <a href="#contact" onClick={(e) => scrollToTarget(e, '#contact')} aria-label="Facebook">
                            <Facebook size={15} strokeWidth={2} />
                        </a>
                        <a href="#contact" onClick={(e) => scrollToTarget(e, '#contact')} aria-label="Instagram">
                            <Instagram size={15} strokeWidth={2} />
                        </a>
                        <a href="#contact" onClick={(e) => scrollToTarget(e, '#contact')} aria-label="Twitter">
                            <Twitter size={15} strokeWidth={2} />
                        </a>
                        <a href="#contact" onClick={(e) => scrollToTarget(e, '#contact')} aria-label="LinkedIn">
                            <Linkedin size={15} strokeWidth={2} />
                        </a>
                        <a href="#contact" onClick={(e) => scrollToTarget(e, '#contact')} aria-label="YouTube">
                            <Youtube size={15} strokeWidth={2} />
                        </a>
                    </div>

                    <a
                        href={`mailto:${contact.email}`}
                        className={`${styles.utilityItem} ${styles.utilityEmail} notranslate`}
                        translate="no"
                    >
                        <Mail size={15} strokeWidth={2.2} aria-hidden="true" />
                        <span>{contact.email}</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ImpactStrip;
