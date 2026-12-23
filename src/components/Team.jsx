import ScrollReveal from './ui/ScrollReveal';
import styles from './Team.module.css';

const teamMembers = [
    {
        name: 'Dr. Nisar Shaikh',
        role: 'President',
        description: 'Founder President and Director guiding community healthcare initiatives in Latur.',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    },
    {
        name: 'Mrs. Tanveer Shaikh',
        role: 'Chief Executive Officer',
        description: 'Project management and counseling for women’s vocational, garment, and design programs.',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    },
    {
        name: 'Mrs. Mumataz Kazi',
        role: 'General Secretary',
        description: 'Leading organizational planning, outreach coordination, and long-term program execution.',
        image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400',
    },
    {
        name: 'Mr. Ravi Kuril',
        role: 'Treasurer',
        description: 'Stewarding budgets, transparent fund allocations, and operational sustainability.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    },
];

const Team = () => {
    return (
        <section id="team" className={`section-padding ${styles.teamSection}`}>
            <div className="container">
                <ScrollReveal className={styles.header}>
                    <span className={styles.kicker}>Leadership · Trustees</span>
                    <h2 className={styles.mainTitle}>Meet our dedicated team</h2>
                    <p className={styles.subtitle}>
                        The trustees and organizers guiding Zinat Janseva Pratisthan forward.
                    </p>
                </ScrollReveal>

                <div className={styles.grid}>
                    {teamMembers.map((member, index) => (
                        <ScrollReveal key={member.name} delay={index * 90} className={styles.cardReveal}>
                            <article className={styles.card}>
                                <div className={styles.imageWrapper}>
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        loading="lazy"
                                        referrerPolicy="no-referrer"
                                    />
                                </div>
                                <div className={styles.content}>
                                    <h3 className={styles.name}>{member.name}</h3>
                                    <p className={styles.role}>{member.role}</p>
                                    <div className={styles.divider} />
                                    <p className={styles.description}>{member.description}</p>
                                </div>
                            </article>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
