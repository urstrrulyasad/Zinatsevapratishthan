import { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import styles from './Testimonials.module.css';

const fallbackTestimonials = [
    {
        role: "Beneficiary",
        name: "Dr.Nisar Shaikh",
        text: "Thanks to this organization, I received the health support I needed during challenging times. The dedication of the staff is unmatched.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
    },
    {
        role: "Community Member",
        name: "Aisha Patel",
        text: "The health awareness programs have been incredibly beneficial for our entire community. Thank you Zinat Pratisthan for your endless support!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
        role: "Patient Relative",
        name: "Rajesh Kumar",
        text: "The low cost MRI services provided by this NGO saved us when we couldn't afford private hospital bills. A true blessing.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
    }
];

const Testimonials = () => {
    const [testimonials, setTestimonials] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const fetchTestimonials = async () => {
            try {
                const snapshot = await getDocs(collection(db, 'site_content/testimonials/items'));
                if (!snapshot.empty) {
                    setTestimonials(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
                } else {
                    setTestimonials(fallbackTestimonials);
                }
            } catch (error) {
                console.error("Failed to fetch testimonials", error);
                setTestimonials(fallbackTestimonials);
            }
        };

        fetchTestimonials();
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
        );
    };

    const renderStars = (rating) => {
        return Array(5).fill(0).map((_, i) => (
            <span key={i} className={i < rating ? styles.starFilled : styles.starEmpty}>★</span>
        ));
    };

    if (testimonials.length === 0) return null;

    return (
        <section id="testimonials" className={`section-padding ${styles.testimonialsSection}`}>
            <div className="container">
                <div className="text-center mb-12">
                    <span className={styles.categoryLabel}>Impact</span>
                    <h2 className={styles.mainTitle}>Voices of the Community</h2>
                    <div className={styles.decorativeLine}></div>
                </div>

                <div className={styles.sliderContainer}>
                    <button className={styles.navButton} onClick={prevSlide} aria-label="Previous">
                        <ChevronLeft size={32} />
                    </button>

                    <div className={styles.sliderTrack}>
                        <div
                            className={styles.slideWrapper}
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {testimonials.map((testimonial, index) => (
                                <div key={testimonial.id || index} className={styles.slide}>
                                    <div className={styles.testimonialCard}>
                                        <div className={styles.quoteIconWrapper}>
                                            <Quote size={40} className={styles.quoteIcon} />
                                        </div>
                                        <p className={styles.text}>"{testimonial.text}"</p>

                                        <div className={styles.profileArea}>
                                            <img src={testimonial.image} alt={testimonial.name} className={styles.avatar} />
                                            <div>
                                                <h3 className={styles.name}>{testimonial.name}</h3>
                                                <p className={styles.role}>{testimonial.role}</p>
                                                <div className={styles.stars}>
                                                    {renderStars(Number(testimonial.rating))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className={styles.navButton} onClick={nextSlide} aria-label="Next">
                        <ChevronRight size={32} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
