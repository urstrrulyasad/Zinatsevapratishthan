import ScrollReveal from './ScrollReveal';
import styles from './ImpactStrip.module.css';

const items = [
    { value: '30%', label: 'Subsidized diagnostic savings' },
    { value: '₹2,200', label: 'Accessible MRI scans' },
    { value: '₹1,200', label: 'Reduced-rate CT imaging' },
    { value: '80G', label: 'Tax-exempt charitable trust' },
];

const ImpactStrip = () => {
    return (
        <div className={styles.wrapper}>
            <ScrollReveal className={styles.strip}>
                {items.map((item, idx) => (
                    <div key={item.label} className={styles.cell}>
                        <span className={styles.value} style={{ transitionDelay: `${idx * 60}ms` }}>
                            {item.value}
                        </span>
                        <span className={styles.label}>{item.label}</span>
                    </div>
                ))}
            </ScrollReveal>
        </div>
    );
};

export default ImpactStrip;
