import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Activity, Stethoscope, Users, CheckCircle2 } from 'lucide-react';
import styles from './ServiceDetails.module.css';

// Mock database for services
const servicesDB = {
    mri: {
        title: "MRI SERVICES",
        subtitle: "Advanced Diagnostics at Affordable Rates",
        fullDescription: "Magnetic Resonance Imaging (MRI) is a critical diagnostic tool. At Zinat Janseva Pratisthan, we ensure that financial constraints never stand in the way of proper medical diagnosis. We provide state-of-the-art MRI facilities at a 30% subsidized rate. Our high-quality imaging ensures patients receive accurate diagnoses, allowing for timely and effective medical treatment.",
        price: "2200/-",
        originalPrice: "3500/-",
        image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200",
        icon: Activity,
        benefits: [
            "High-resolution imaging",
            "Detailed reports within 24 hours",
            "Expert radiologist consultations",
            "Subsidized cost for low-income families"
        ]
    },
    ctscan: {
        title: "CT SCAN SERVICES",
        subtitle: "Precision Imaging for Critical Care",
        fullDescription: "A Computed Tomography (CT) scan provides detailed cross-sectional images of the body. We offer advanced CT Scan facilities at significantly reduced rates to support poor and needy patients. Our goal is to make critical imaging accessible to everyone across Latur and surrounding regions without the burden of private hospital bills.",
        price: "1200/-",
        originalPrice: "2000/-",
        image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=1200",
        icon: Stethoscope,
        benefits: [
            "Rapid scan times",
            "Minimal radiation exposure",
            "Immediate trauma assessments",
            "Emergency support 24/7"
        ]
    },
    programs: {
        title: "HEALTH PROGRAMS",
        subtitle: "Community Education and Preventive Care",
        fullDescription: "Prevention is better than cure. We conduct regular workshops, free medical camps, and community sessions to educate people on health, hygiene, and preventive care. Our programs aim to uplift rural health standards by offering free initial screenings, distributing sanitary kits, and fostering community awareness.",
        price: "Free",
        originalPrice: "N/A",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200",
        icon: Users,
        benefits: [
            "Free health, dental, and eye checkups",
            "Hygiene awareness workshops",
            "Women's health and empowerment seminars",
            "Free distribution of medicines"
        ]
    }
};

const ServiceDetails = () => {
    const { id } = useParams();
    const service = servicesDB[id] || null;

    if (!service) {
        return (
            <div className="container section-padding text-center">
                <h2>Service Not Found</h2>
                <Link to="/" className="btn-primary mt-4">Return Home</Link>
            </div>
        );
    }

    const Icon = service.icon;

    return (
        <main className={styles.servicePage}>
            {/* Hero Image Section */}
            <div className={styles.heroWrapper}>
                <div className={styles.imageOverlay}></div>
                <img src={service.image} alt={service.title} className={styles.heroImage} />
                <div className={styles.heroContent}>
                    <Link to="/#services" className={styles.backLink}>
                        <ArrowLeft size={20} /> Back to Services
                    </Link>
                    <div className={styles.titleGroup}>
                        <div className={styles.iconBox}>
                            <Icon size={32} />
                        </div>
                        <h1 className={styles.title}>{service.title}</h1>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className={`container ${styles.contentWrapper}`}>
                <div className={styles.grid}>
                    <div className={styles.mainContent}>
                        <h2 className={styles.subtitle}>{service.subtitle}</h2>
                        <div className={styles.decorativeLine}></div>
                        <p className={styles.description}>{service.fullDescription}</p>

                        <h3 className={styles.benefitsTitle}>Key Benefits</h3>
                        <ul className={styles.benefitsList}>
                            {service.benefits.map((benefit, i) => (
                                <li key={i}>
                                    <CheckCircle2 className={styles.checkIcon} size={20} />
                                    {benefit}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.sidebar}>
                        <div className={styles.pricingCard}>
                            <h3>Service Cost</h3>
                            <div className={styles.priceContainer}>
                                {service.originalPrice !== "N/A" && (
                                    <span className={styles.originalPrice}>{service.originalPrice}</span>
                                )}
                                <span className={styles.currentPrice}>{service.price}</span>
                            </div>
                            <p className={styles.pricingNote}>
                                *Subsidized rates exclusively for beneficiaries under our program.
                            </p>
                            <Link to="/donate" className={`btn-primary ${styles.donateBtn}`}>
                                Support This Service
                            </Link>
                            <p className={styles.contactPrompt}>
                                Need to book an appointment? <br /><Link to="/#contact">Contact us today.</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default ServiceDetails;
