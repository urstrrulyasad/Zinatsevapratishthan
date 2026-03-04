import styles from './Blocks.module.css';

const SpacerBlock = ({ data, editMode, onUpdate }) => {
    return (
        <div
            className={styles.spacerBlock}
            style={{ height: `${data.height || 60}px` }}
        >
            {editMode && (
                <div className={styles.spacerLabel}>
                    <span>Spacer: {data.height || 60}px</span>
                    <input
                        type="range"
                        min="20"
                        max="200"
                        value={data.height || 60}
                        onChange={(e) => onUpdate && onUpdate({ ...data, height: parseInt(e.target.value) })}
                    />
                </div>
            )}
        </div>
    );
};

export default SpacerBlock;
