import { useState } from 'react';
import { Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '../ui/ScrollReveal';
import styles from './Blocks.module.css';

const ContactBlock = ({ data, editMode, onUpdate }) => {
    const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleEdit = (field, value) => {
        if (editMode && onUpdate) onUpdate({ ...data, [field]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editMode || !form.name.trim() || !form.email.trim() || !form.message.trim()) return;
        setSubmitted(true);
    };

    return (
        <section className={styles.contactBlock}>
            <ScrollReveal className={styles.sectionHeader}>
                <span className={styles.categoryLabel}>Get in Touch</span>
                <h2
                    className={styles.sectionTitle}
                    contentEditable={editMode}
                    suppressContentEditableWarning
                    onBlur={(e) => handleEdit('title', e.target.innerText)}
                >
                    {data.title || 'Contact Us'}
                </h2>
                <div className={styles.decorLine} />
            </ScrollReveal>

            <ScrollReveal delay={100}>
                <div className={styles.contactGrid}>
                    <div className={styles.contactInfo}>
                        <h3
                            contentEditable={editMode}
                            suppressContentEditableWarning
                            onBlur={(e) => handleEdit('orgName', e.target.innerText)}
                        >
                            {data.orgName || 'Zinat Janseva Pratisthan'}
                        </h3>
                        <p
                            contentEditable={editMode}
                            suppressContentEditableWarning
                            onBlur={(e) => handleEdit('address', e.target.innerText)}
                        >
                            {data.address || 'In Front Of Deshmukh Hotel, Old Ausa Road, Latur, MH, India'}
                        </p>
                        <div className={styles.contactRow}>
                            <span className={styles.contactIconBox} aria-hidden="true"><Phone size={17} /></span>
                            <span
                                className="notranslate"
                                translate="no"
                                contentEditable={editMode}
                                suppressContentEditableWarning
                                onBlur={(e) => handleEdit('phone', e.target.innerText)}
                            >
                                {data.phone || '+91 9422071680 / 9209594611'}
                            </span>
                        </div>
                        <div className={styles.contactRow}>
                            <span className={styles.contactIconBox} aria-hidden="true"><Mail size={17} /></span>
                            <span
                                className="notranslate"
                                translate="no"
                                contentEditable={editMode}
                                suppressContentEditableWarning
                                onBlur={(e) => handleEdit('email', e.target.innerText)}
                            >
                                {data.email || 'zinatjansevapratisthan@gmail.com'}
                            </span>
                        </div>
                        <div className={styles.contactRow}>
                            <span className={styles.contactIconBox} aria-hidden="true"><Clock size={17} /></span>
                            <span
                                contentEditable={editMode}
                                suppressContentEditableWarning
                                onBlur={(e) => handleEdit('hours', e.target.innerText)}
                            >
                                {data.hours || '09:00 AM - 09:00 PM'}
                            </span>
                        </div>
                    </div>

                    <div className={styles.contactForm}>
                        {submitted ? (
                            <div className={styles.contactSuccess}>
                                <CheckCircle2 size={42} style={{ color: 'var(--color-accent)', margin: '0 auto' }} />
                                <h3 style={{ marginTop: '0.75rem' }}>Message received</h3>
                                <p>
                                    Thank you, {form.name}. We will reply to <strong>{form.email}</strong> within 24 hours.
                                </p>
                                <button
                                    type="button"
                                    className={styles.heroPrimaryBtn}
                                    onClick={() => {
                                        setForm({ name: '', phone: '', email: '', message: '' });
                                        setSubmitted(false);
                                    }}
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <>
                                <h3>Send us a message</h3>
                                <p className={styles.contactFormSub}>We typically reply within 24 hours.</p>
                                <form onSubmit={handleSubmit}>
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        required
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone Number"
                                        required
                                        value={form.phone}
                                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        required
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    />
                                    <textarea
                                        placeholder="Your Message"
                                        rows={4}
                                        required
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    />
                                    <button type="submit" className={styles.heroPrimaryBtn}>
                                        <span>Send Message</span>
                                        <Send size={16} />
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
};

export default ContactBlock;
