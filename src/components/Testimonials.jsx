import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';
import styles from './Testimonials.module.css';

const fallbackTestimonials = [
    {
        role: 'Beneficiary',
        name: 'Dr. Nisar Shaikh',
        text: 'Thanks to this organization, families receive the diagnostic support they need during critical moments. The dedication of the team is unmatched.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    },
    {
        role: 'Community Member',
        name: 'Aisha Patel',
        text: 'The health awareness programs have made a real difference for our neighborhood. Zinat Pratisthan consistently shows up for local families.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    },
    {
        role: 'Patient Relative',
        name: 'Rajesh Kumar',
        text: 'The subsidized MRI services helped our family when private hospital bills were out of reach. Transparent, respectful, and deeply compassionate care.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    },
];

const Testimonials = () => {
    const testimonials = fallbackTestimonials;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused || testimonials.length <= 1) return;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 6500);
        return () => clearInterval(timer);
    }, [paused, testimonials.length]);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    };

    const current = testimonials[currentIndex];

    return (
        <section
            id="testimonials"
            className={`section-padding ${styles.testimonialsSection}`}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div className="container">
                <ScrollReveal className={styles.header}>
                    <span className={styles.kicker}>Impact · Community Voices</span>
                    <h2 className={styles.mainTitle}>Stories from families we serve</h2>
                </ScrollReveal>

                <ScrollReveal delay={100} className={styles.stage}>
                    <div className={styles.quoteCard}>
                        <div className={styles.stars} aria-label={`${current.rating} out of 5 stars`}>
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                    key={i}
                                    size={16}
                                    className={i < current.rating ? styles.starFilled : styles.starEmpty}
                                    fill={i < current.rating ? 'currentColor' : 'none'}
                                />
                            ))}
                        </div>

                        <blockquote key={currentIndex} className={styles.quoteText}>
                            “{current.text}”
                        </blockquote>

                        <div className={styles.footerRow}>
                            <div key={`p-${currentIndex}`} className={styles.profile}>
                                <img
                                    src={current.image}
                                    alt={current.name}
                                    className={styles.avatar}
                                    referrerPolicy="no-referrer"
                                />
                                <div>
                                    <div className={styles.name}>{current.name}</div>
                                    <div className={styles.role}>{current.role}</div>
                                </div>
                            </div>

                            <div className={styles.controls}>
                                <span className={styles.counter}>
                                    {String(currentIndex + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
                                </span>
                                <button
                                    type="button"
                                    onClick={prevSlide}
                                    className={styles.navButton}
                                    aria-label="Previous testimonial"
                                >
                                    <ChevronLeft size={19} />
                                </button>
                                <button
                                    type="button"
                                    onClick={nextSlide}
                                    className={styles.navButton}
                                    aria-label="Next testimonial"
                                >
                                    <ChevronRight size={19} />
                                </button>
                            </div>
                        </div>

                        <div className={styles.progressBars} role="tablist" aria-label="Select testimonial">
                            {testimonials.map((t, idx) => (
                                <button
                                    key={t.name}
                                    type="button"
                                    role="tab"
                                    aria-selected={idx === currentIndex}
                                    aria-label={`View story from ${t.name}`}
                                    className={`${styles.bar} ${idx === currentIndex ? styles.barActive : ''}`}
                                    onClick={() => setCurrentIndex(idx)}
                                />
                            ))}
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};

export default Testimonials;
