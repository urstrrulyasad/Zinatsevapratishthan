import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Stethoscope, Users, HeartPulse, Cross, Navigation } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import styles from './Services.module.css';

// Fallback static data
const fallbackServices = [
    {
        id: "mri",
        title: "MRI SERVICES",
        description: "We provide state-of-the-art MRI facilities at 30% less cost for underprivileged and needy patients. High-quality diagnostics now accessible at just 2200/-.",
        image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
        icon: "Activity"
    },
    {
        id: "ctscan",
        title: "CT SCAN SERVICES",
        description: "Advanced CT Scan facilities offered at 30% reduced rates to support poor and needy patients. Precision imaging ensuring the best care at just 1200/-.",
        image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=800",
        icon: "Stethoscope"
    },
    {
        id: "programs",
        title: "HEALTH PROGRAMS",
        description: "Conducting regular workshops, medical camps, and sessions to educate the community on health, hygiene, and preventive care with free initial screenings.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
        icon: "Users"
    }
];

// Helper to render lucide strings from db
const iconMap = {
    Activity,
    Stethoscope,
    Users,
    HeartPulse,
    Cross,
    Navigation
};

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const snapshot = await getDocs(collection(db, 'site_content/services/items'));
                if (!snapshot.empty) {
                    setServices(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
                } else {
                    setServices(fallbackServices);
                }
            } catch (error) {
                console.error("Failed to fetch services layout", error);
                setServices(fallbackServices);
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    return (
        <section id="services" className={`section-padding ${styles.servicesSection}`}>
            <div className={`container ${styles.containerOffset}`}>
                <div className="text-center mb-12 animate-fade-in-up">
                    <span className={styles.categoryLabel}>Arogyam</span>
                    <h2 className={styles.mainTitle}>Our Healthcare Initiatives</h2>
                    <div className={styles.decorativeLine}></div>
                </div>

                <div className={styles.grid}>
                    {services.map((service, index) => {
                        const IconComponent = iconMap[service.icon] || HeartPulse;

                        return (
                            <div key={service.id || index} className={styles.card}>
                                <div className={styles.imageWrapper}>
                                    {service.icon !== "none" && (
                                        <div className={styles.iconContainer}>
                                            <IconComponent size={24} strokeWidth={2} />
                                        </div>
                                    )}
                                    <img src={service.image} alt={service.title} loading="lazy" />
                                    <div className={styles.overlay}></div>
                                </div>
                                <div className={styles.content}>
                                    <h4 className={styles.cardTitle}>{service.title}</h4>
                                    <p className={styles.cardDescription}>{service.description}</p>
                                    <Link to={`/service/${service.id}`} className={styles.readMore}>
                                        Learn More &rarr;
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Services;
