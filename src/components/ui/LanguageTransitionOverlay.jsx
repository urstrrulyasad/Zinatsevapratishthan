import { ArrowRight, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './LanguageTransitionOverlay.module.css';

const LanguageTransitionOverlay = () => {
    const { isTranslating, transitionInfo } = useLanguage();

    if (!isTranslating || !transitionInfo) return null;

    const { from, to } = transitionInfo;

    return (
        <div
            className={`${styles.overlay} notranslate`}
            translate="no"
            role="status"
            aria-live="polite"
            aria-label={`Switching language from ${from.name} to ${to.name}`}
        >
            <div className={styles.card}>
                <div className={styles.iconRing} aria-hidden="true">
                    <span className={styles.orbit} />
                    <Globe size={26} className={styles.globe} />
                </div>

                <p className={styles.kicker}>Switching language</p>

                <div className={styles.route}>
                    <div className={styles.langSide}>
                        <span className={styles.flag} aria-hidden="true">{from.flag}</span>
                        <span className={styles.native}>{from.native}</span>
                    </div>

                    <span className={styles.arrowWrap} aria-hidden="true">
                        <ArrowRight size={18} />
                    </span>

                    <div className={`${styles.langSide} ${styles.langTarget}`}>
                        <span className={styles.flag} aria-hidden="true">{to.flag}</span>
                        <span className={styles.native}>{to.native}</span>
                    </div>
                </div>

                <p className={styles.hint}>Updating page content to {to.name}…</p>

                <div className={styles.progressTrack} aria-hidden="true">
                    <div className={styles.progressBar} />
                </div>
            </div>
        </div>
    );
};

export default LanguageTransitionOverlay;
