import { Linkedin, Twitter, Mail } from 'lucide-react';
import styles from './Team.module.css';

const teamMembers = [
    {
        name: "Dr. Nisar Shaikh",
        role: "President",
        description: "Main Founder President and Director of this NGO",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Mrs. Tanveer Shaikh",
        role: "C.E.O.",
        description: "Project managing and counselling for female cosmetic, garment and fashion designing initiatives.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Mrs. Mumataz Kazi",
        role: "General Secretary",
        description: "NGO Secretary handling overall planning and long-term project management.",
        image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Mr. Ravi Kuril",
        role: "Treasurer",
        description: "NGO Treasurer managing budgets, funding allocations, and operational resources.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
    }
];

const Team = () => {
    return (
        <section id="team" className={`section-padding ${styles.teamSection}`}>
            <div className="container">
                <div className="text-center mb-12 animate-fade-in-up">
                    <span className={styles.categoryLabel}>Leadership</span>
                    <h2 className={styles.mainTitle}>Meet Our Dedicated Team</h2>
                    <div className={styles.decorativeLine}></div>
                    <p className={styles.subtitle}>
                        The passionate individuals driving our vision forward.
                    </p>
                </div>

                <div className={styles.grid}>
                    {teamMembers.map((member, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <img src={member.image} alt={member.name} loading="lazy" />
                                <div className={styles.socialOverlay}>
                                    <button className={styles.socialIcon}><Linkedin size={18} /></button>
                                    <button className={styles.socialIcon}><Twitter size={18} /></button>
                                    <button className={styles.socialIcon}><Mail size={18} /></button>
                                </div>
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.name}>{member.name}</h3>
                                <h4 className={styles.role}>{member.role}</h4>
                                <div className={styles.divider}></div>
                                <p className={styles.description}>{member.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
