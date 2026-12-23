import { Link } from 'react-router-dom';
import { Activity, Stethoscope, Users, HeartPulse, Cross, Navigation, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';
import styles from './Services.module.css';

const fallbackServices = [
    {
        id: 'mri',
        title: 'MRI Services',
        description: 'State-of-the-art MRI facilities at 30% reduced cost for underprivileged patients — high-resolution diagnostics accessible at ₹2,200.',
        image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800',
        icon: 'Activity',
    },
    {
        id: 'ctscan',
        title: 'CT Scan Services',
        description: 'Advanced CT Scan imaging offered at 30% reduced rates to support families in need — precision care accessible at ₹1,200.',
        image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=800',
        icon: 'Stethoscope',
    },
    {
        id: 'programs',
        title: 'Health Programs',
        description: 'Regular workshops, medical camps, and preventive care sessions with free initial screenings across communities in Latur.',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
        icon: 'Users',
    },
];

const iconMap = {
    Activity,
    Stethoscope,
    Users,
    HeartPulse,
    Cross,
    Navigation,
};

const Services = () => {
    return (
        <section id="services" className={`section-padding ${styles.servicesSection}`}>
            <div className="container">
                <ScrollReveal className={styles.header}>
                    <span className={styles.kicker}>Arogyam · Core Healthcare</span>
                    <h2 className={styles.mainTitle}>Subsidized diagnostics and community care</h2>
                    <p className={styles.sectionDesc}>
                        Accessible medical imaging and preventive health programs delivered with dignity.
                    </p>
                </ScrollReveal>

                <div className={styles.grid}>
                    {fallbackServices.map((service, index) => {
                        const IconComponent = iconMap[service.icon] || HeartPulse;

                        return (
                            <ScrollReveal key={service.id} delay={index * 100} className={styles.cardReveal}>
                                <Link to={`/service/${service.id}`} className={styles.card}>
                                    <div className={styles.imageWrapper}>
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            loading="lazy"
                                            referrerPolicy="no-referrer"
                                        />
                                        <div className={styles.imageScrim} />
                                        <span className={styles.indexNum}>0{index + 1}</span>
                                        {service.icon !== 'none' && (
                                            <span className={styles.iconBadge} aria-hidden="true">
                                                <IconComponent size={18} strokeWidth={2} />
                                            </span>
                                        )}
                                    </div>
                                    <div className={styles.content}>
                                        <h3 className={styles.cardTitle}>{service.title}</h3>
                                        <p className={styles.cardDescription}>{service.description}</p>
                                        <span className={styles.readMore}>
                                            <span>Explore details</span>
                                            <ArrowUpRight size={16} className={styles.arrowIcon} />
                                        </span>
                                    </div>
                                </Link>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Services;
