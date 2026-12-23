import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Activity, Stethoscope, Users, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '../components/ui/ScrollReveal';
import styles from './ServiceDetails.module.css';

const servicesDB = {
    mri: {
        title: 'MRI Services',
        subtitle: 'Advanced diagnostics at subsidized rates',
        fullDescription: 'Magnetic Resonance Imaging (MRI) is a critical diagnostic tool. At Zinat Janseva Pratisthan, we ensure financial constraints do not prevent timely diagnosis. We provide high-resolution MRI facilities at a 30% subsidized rate so families receive accurate imaging and specialist support.',
        price: '₹2,200',
        originalPrice: '₹3,500',
        image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200',
        icon: Activity,
        benefits: [
            'High-resolution diagnostic imaging',
            'Detailed reports within 24 hours',
            'Expert radiologist consultations',
            'Subsidized cost for low-income families',
        ],
    },
    ctscan: {
        title: 'CT Scan Services',
        subtitle: 'Precision imaging for critical care',
        fullDescription: 'A Computed Tomography (CT) scan provides detailed cross-sectional images of the body. We offer advanced CT scan facilities at reduced rates across Latur and surrounding regions to make critical imaging accessible without the burden of private hospital fees.',
        price: '₹1,200',
        originalPrice: '₹2,000',
        image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=1200',
        icon: Stethoscope,
        benefits: [
            'Rapid scan times',
            'Minimal radiation exposure',
            'Immediate trauma assessments',
            'Emergency support availability',
        ],
    },
    programs: {
        title: 'Health Programs',
        subtitle: 'Community education and preventive care',
        fullDescription: 'Prevention is foundational to community well-being. We conduct regular workshops, free medical camps, and awareness sessions focused on hygiene, maternal health, and preventive screenings across rural and urban neighborhoods.',
        price: 'Free',
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200',
        icon: Users,
        benefits: [
            'Free health, dental, and eye checkups',
            'Hygiene awareness workshops',
            "Women's health and empowerment seminars",
            'Free distribution of essential medicines',
        ],
    },
};

const ServiceDetails = () => {
    const { id } = useParams();
    const service = servicesDB[id] || null;

    if (!service) {
        return (
            <div className="container section-padding text-center">
                <h2 style={{ marginBottom: '1rem' }}>Service Not Found</h2>
                <Link to="/" className="btn-primary">Return Home</Link>
            </div>
        );
    }

    const Icon = service.icon;

    return (
        <main className={styles.servicePage}>
            <div className={styles.heroWrapper}>
                <img
                    src={service.image}
                    alt={service.title}
                    className={styles.heroImage}
                    referrerPolicy="no-referrer"
                />
                <div className={styles.imageOverlay} />
                <div className={styles.heroContent}>
                    <Link to="/#services" className={styles.backLink}>
                        <ArrowLeft size={18} /> Back to Services
                    </Link>
                    <div className={styles.titleGroup}>
                        <span className={styles.iconBox} aria-hidden="true">
                            <Icon size={26} />
                        </span>
                        <h1 className={styles.title}>{service.title}</h1>
                    </div>
                </div>
            </div>

            <div className={`container ${styles.contentWrapper}`}>
                <div className={styles.grid}>
                    <ScrollReveal className={styles.mainContent}>
                        <h2 className={styles.subtitle}>{service.subtitle}</h2>
                        <div className={styles.decorativeLine} />
                        <p className={styles.description}>{service.fullDescription}</p>

                        <h3 className={styles.benefitsTitle}>Key Benefits</h3>
                        <ul className={styles.benefitsList}>
                            {service.benefits.map((benefit) => (
                                <li key={benefit}>
                                    <CheckCircle2 className={styles.checkIcon} size={19} />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </ScrollReveal>

                    <ScrollReveal delay={100} className={styles.sidebar}>
                        <div className={styles.pricingCard}>
                            <h3>Service Cost</h3>
                            <div className={styles.priceContainer}>
                                {service.originalPrice && (
                                    <span className={styles.originalPrice}>{service.originalPrice}</span>
                                )}
                                <span className={styles.currentPrice}>{service.price}</span>
                            </div>
                            <p className={styles.pricingNote}>
                                Subsidized rates available for beneficiaries under our community program.
                            </p>
                            <Link to="/donate" className={`btn-primary ${styles.donateBtn}`}>
                                Support This Service
                            </Link>
                            <p className={styles.contactPrompt}>
                                Need an appointment? <Link to="/#contact">Contact us today.</Link>
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </main>
    );
};

export default ServiceDetails;
