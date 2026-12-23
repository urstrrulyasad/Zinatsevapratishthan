import { useState } from 'react';
import { Phone, Mail, Clock, MapPin, CheckCircle2, Send } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';
import styles from './Contact.module.css';

const Contact = () => {
    const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
        setSubmitted(true);
    };

    const handleReset = () => {
        setForm({ name: '', phone: '', email: '', message: '' });
        setSubmitted(false);
    };

    return (
        <section id="contact" className={`section-padding ${styles.contactSection}`}>
            <div className="container">
                <ScrollReveal className={styles.header}>
                    <span className={styles.kicker}>Get in Touch</span>
                    <h2 className={styles.mainTitle}>Reach Zinat Janseva Pratisthan</h2>
                </ScrollReveal>

                <ScrollReveal delay={100} className={styles.contactWrapper}>
                    <div className={styles.infoCard}>
                        <div className={styles.infoHeader}>
                            <h3 className={styles.orgName}>Zinat Janseva Pratisthan</h3>
                            <p className={styles.orgAddress}>
                                <MapPin size={16} className={styles.inlineIcon} />
                                <span>In front of Deshmukh Hotel, Old Ausa Road, Latur, Maharashtra, India</span>
                            </p>
                        </div>

                        <div className={styles.contactDetails}>
                            <div className={styles.infoRow}>
                                <span className={styles.iconBox} aria-hidden="true"><Phone size={18} /></span>
                                <div>
                                    <span className={styles.infoLabel}>Phone</span>
                                    <a href="tel:+919422071680" className={`${styles.infoText} notranslate`} translate="no">+91 9422071680 / 9209594611</a>
                                </div>
                            </div>
                            <div className={styles.infoRow}>
                                <span className={styles.iconBox} aria-hidden="true"><Mail size={18} /></span>
                                <div>
                                    <span className={styles.infoLabel}>Email</span>
                                    <a href="mailto:zinatjansevapratisthan@gmail.com" className={`${styles.infoText} notranslate`} translate="no">
                                        zinatjansevapratisthan@gmail.com
                                    </a>
                                </div>
                            </div>
                            <div className={styles.infoRow}>
                                <span className={styles.iconBox} aria-hidden="true"><Clock size={18} /></span>
                                <div>
                                    <span className={styles.infoLabel}>Working Hours</span>
                                    <span className={styles.infoText}>09:00 AM – 09:00 PM</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.presidentNote}>
                            <h4>President&apos;s Note</h4>
                            <p>For inquiries about joining, volunteering, or supporting our healthcare programs, visit our campus or send us a message.</p>
                            <p className={styles.signature}>— Dr. Nisar Shaikh</p>
                        </div>
                    </div>

                    <div className={styles.formCard}>
                        {submitted ? (
                            <div className={styles.successState}>
                                <CheckCircle2 size={44} className={styles.successIcon} />
                                <h3>Message received</h3>
                                <p>
                                    Thank you, {form.name}. Our team will follow up at <strong>{form.email}</strong> within 24 hours.
                                    For urgent diagnostic appointments, please call us directly.
                                </p>
                                <button type="button" onClick={handleReset} className={styles.resetBtn}>
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <>
                                <h3 className={styles.formTitle}>Send us a message</h3>
                                <p className={styles.formSubtitle}>We typically reply within 24 hours.</p>

                                <form className={styles.form} onSubmit={handleSubmit}>
                                    <div className={styles.rowTwo}>
                                        <div className={styles.field}>
                                            <label htmlFor="contact-name">Full name</label>
                                            <input
                                                type="text"
                                                id="contact-name"
                                                required
                                                value={form.name}
                                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                                placeholder="Your name"
                                            />
                                        </div>
                                        <div className={styles.field}>
                                            <label htmlFor="contact-phone">Phone number</label>
                                            <input
                                                type="tel"
                                                id="contact-phone"
                                                required
                                                value={form.phone}
                                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                                placeholder="+91"
                                            />
                                        </div>
                                    </div>

                                    <div className={styles.field}>
                                        <label htmlFor="contact-email">Email address</label>
                                        <input
                                            type="email"
                                            id="contact-email"
                                            required
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="you@example.com"
                                        />
                                    </div>

                                    <div className={styles.field}>
                                        <label htmlFor="contact-message">Your message</label>
                                        <textarea
                                            id="contact-message"
                                            rows="4"
                                            required
                                            value={form.message}
                                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                                            placeholder="How can we help?"
                                        />
                                    </div>

                                    <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
                                        <span>Send Message</span>
                                        <Send size={16} />
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};

export default Contact;
