import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
    return (
        <section id="contact" className={`section-padding ${styles.contactSection}`}>
            <div className="container">
                <div className="text-center mb-12 animate-fade-in-up">
                    <span className={styles.categoryLabel}>Get in Touch</span>
                    <h2 className={styles.mainTitle}>CONTACT US</h2>
                    <div className={styles.decorativeLine}></div>
                </div>

                <div className={styles.contactWrapper}>
                    {/* Information Card (Left) */}
                    <div className={styles.infoCard}>
                        <div className={styles.infoHeader}>
                            <h3 className={styles.orgName}>Zinat Janseva Pratisthan</h3>
                            <p className={styles.orgAddress}>
                                In Front Of Deshmukh Hotel, Old Ausa Road,<br />
                                Latur, MH, India, Maharashtra
                            </p>
                        </div>

                        <div className={styles.contactDetails}>
                            <div className={styles.infoRow}>
                                <div className={styles.iconBox}><Phone size={20} /></div>
                                <div>
                                    <span className={styles.infoLabel}>Call Us</span>
                                    <span className={styles.infoText}>+91 9422071680 / 9209594611</span>
                                </div>
                            </div>
                            <div className={styles.infoRow}>
                                <div className={styles.iconBox}><Mail size={20} /></div>
                                <div>
                                    <span className={styles.infoLabel}>Email</span>
                                    <a href="mailto:zinatjansevapratisthan@gmail.com" className={styles.infoText}>zinatjansevapratisthan@gmail.com</a>
                                </div>
                            </div>
                            <div className={styles.infoRow}>
                                <div className={styles.iconBox}><Clock size={20} /></div>
                                <div>
                                    <span className={styles.infoLabel}>Working Hours</span>
                                    <span className={styles.infoText}>09:00 AM - 09:00 PM</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.presidentNote}>
                            <h4>President's Note:</h4>
                            <p>For more queries and information about joining or donating, feel free to visit our campus or drop us an email.</p>
                            <p className={styles.signature}>- Dr. Nisar Shaikh</p>
                        </div>
                    </div>

                    {/* Contact Form (Right) */}
                    <div className={styles.formCard}>
                        <h3 className={styles.formTitle}>Send us a Message</h3>
                        <p className={styles.formSubtitle}>We typically reply within 24 hours.</p>

                        <form className={styles.form}>
                            <div className={styles.inputGroup}>
                                <input type="text" id="name" required placeholder=" " />
                                <label htmlFor="name">Full Name</label>
                            </div>

                            <div className={styles.inputGroup}>
                                <input type="tel" id="phone" required placeholder=" " />
                                <label htmlFor="phone">Phone Number</label>
                            </div>

                            <div className={styles.inputGroup}>
                                <input type="email" id="email" required placeholder=" " />
                                <label htmlFor="email">Email Address</label>
                            </div>

                            <div className={styles.textGroup}>
                                <textarea id="message" rows="4" required placeholder=" "></textarea>
                                <label htmlFor="message">Your Message</label>
                            </div>

                            <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
