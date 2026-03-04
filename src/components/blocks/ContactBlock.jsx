import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import styles from './Blocks.module.css';

const ContactBlock = ({ data, editMode, onUpdate }) => {
    const handleEdit = (field, value) => {
        if (editMode && onUpdate) onUpdate({ ...data, [field]: value });
    };

    return (
        <section className={styles.contactBlock}>
            <div className={styles.sectionHeader}>
                <span className={styles.categoryLabel}>Get in Touch</span>
                <h2 className={styles.sectionTitle}
                    contentEditable={editMode} suppressContentEditableWarning
                    onBlur={(e) => handleEdit('title', e.target.innerText)}
                >{data.title || 'CONTACT US'}</h2>
                <div className={styles.decorLine}></div>
            </div>
            <div className={styles.contactGrid}>
                <div className={styles.contactInfo}>
                    <h3 contentEditable={editMode} suppressContentEditableWarning
                        onBlur={(e) => handleEdit('orgName', e.target.innerText)}
                    >{data.orgName || 'Zinat Janseva Pratisthan'}</h3>
                    <p contentEditable={editMode} suppressContentEditableWarning
                        onBlur={(e) => handleEdit('address', e.target.innerText)}
                    >{data.address || 'In Front Of Deshmukh Hotel, Old Ausa Road, Latur, MH, India'}</p>
                    <div className={styles.contactRow}>
                        <Phone size={18} />
                        <span contentEditable={editMode} suppressContentEditableWarning
                            onBlur={(e) => handleEdit('phone', e.target.innerText)}
                        >{data.phone || '+91 9422071680 / 9209594611'}</span>
                    </div>
                    <div className={styles.contactRow}>
                        <Mail size={18} />
                        <span contentEditable={editMode} suppressContentEditableWarning
                            onBlur={(e) => handleEdit('email', e.target.innerText)}
                        >{data.email || 'zinatjansevapratisthan@gmail.com'}</span>
                    </div>
                    <div className={styles.contactRow}>
                        <Clock size={18} />
                        <span contentEditable={editMode} suppressContentEditableWarning
                            onBlur={(e) => handleEdit('hours', e.target.innerText)}
                        >{data.hours || '09:00 AM - 09:00 PM'}</span>
                    </div>
                </div>
                <div className={styles.contactForm}>
                    <h3>Send us a Message</h3>
                    <form onSubmit={(e) => e.preventDefault()}>
                        <input type="text" placeholder="Full Name" />
                        <input type="tel" placeholder="Phone Number" />
                        <input type="email" placeholder="Email Address" />
                        <textarea placeholder="Your Message" rows={4}></textarea>
                        <button type="submit" className={styles.heroPrimaryBtn}>Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactBlock;
