import ScrollReveal from '../ui/ScrollReveal';
import styles from './Blocks.module.css';

const TextBlock = ({ data, editMode, onUpdate }) => {
    const handleEdit = (field, value) => {
        if (editMode && onUpdate) onUpdate({ ...data, [field]: value });
    };

    return (
        <section className={styles.textBlock}>
            <ScrollReveal className={styles.textContainer}>
                <h2
                    className={styles.textHeading}
                    contentEditable={editMode}
                    suppressContentEditableWarning
                    onBlur={(e) => handleEdit('heading', e.target.innerText)}
                >
                    {data.heading || 'Section Title'}
                </h2>
                <div className={styles.textDivider} />
                <p
                    className={styles.textBody}
                    contentEditable={editMode}
                    suppressContentEditableWarning
                    onBlur={(e) => handleEdit('body', e.target.innerText)}
                >
                    {data.body || 'Add your content here...'}
                </p>
            </ScrollReveal>
        </section>
    );
};

export default TextBlock;
