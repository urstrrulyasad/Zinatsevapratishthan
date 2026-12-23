import { useState } from 'react';
import { db } from '../../supabase';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import styles from './ThemeDesigner.module.css';

const FONT_OPTIONS = [
    { label: 'Cinzel (Display Serif)', value: "'Cinzel', Georgia, serif" },
    { label: 'Lora (Serif)', value: "'Lora', Georgia, serif" },
    { label: 'Merriweather (Serif)', value: "'Merriweather', Georgia, serif" },
    { label: 'Plus Jakarta Sans', value: "'Plus Jakarta Sans', sans-serif" },
    { label: 'Outfit', value: "'Outfit', sans-serif" },
    { label: 'Inter', value: "'Inter', sans-serif" },
    { label: 'Roboto', value: "'Roboto', sans-serif" },
    { label: 'Poppins', value: "'Poppins', sans-serif" },
    { label: 'Montserrat', value: "'Montserrat', sans-serif" },
    { label: 'Lato', value: "'Lato', sans-serif" },
    { label: 'Open Sans', value: "'Open Sans', sans-serif" },
    { label: 'Nunito', value: "'Nunito', sans-serif" },
];

const COLOR_FIELDS = [
    { key: 'colorPrimary', labelKey: 'theme.primary' },
    { key: 'colorSecondary', labelKey: 'theme.secondary' },
    { key: 'colorAccent', labelKey: 'theme.accent' },
    { key: 'colorAccentHover', labelKey: 'theme.accentHover' },
    { key: 'colorBackground', labelKey: 'theme.background' },
    { key: 'colorSurface', labelKey: 'theme.surface' },
    { key: 'colorTextMain', labelKey: 'theme.textMain' },
    { key: 'colorTextMuted', labelKey: 'theme.textMuted' },
    { key: 'colorBorder', labelKey: 'theme.border' },
];

const ThemeDesigner = () => {
    const { theme, setTheme, DEFAULT_THEME, applyTheme } = useTheme();
    const { t } = useLanguage();
    const [draft, setDraft] = useState({ ...theme });
    const [saving, setSaving] = useState(false);

    const updateDraft = (key, value) => {
        const updated = { ...draft, [key]: value };
        setDraft(updated);
        // Live preview: apply immediately
        applyTheme(updated);
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const { error } = await db.from('settings').upsert({
                id: 'theme',
                data: draft,
                updated_at: new Date().toISOString()
            });
            if (error) throw error;
            setTheme(draft);
            alert(t('theme.saved'));
        } catch (err) {
            console.error('Failed to save theme:', err);
            alert('Failed to save theme. Check permissions.');
        } finally {
            setSaving(false);
        }
    };

    const handleReset = () => {
        setDraft({ ...DEFAULT_THEME });
        applyTheme(DEFAULT_THEME);
    };

    return (
        <div className={styles.themeDesigner}>
            <header className={styles.header}>
                <div>
                    <h2>{t('theme.title')}</h2>
                    <p className={styles.subtitle}>{t('theme.subtitle')}</p>
                </div>
                <div className={styles.headerActions}>
                    <button onClick={handleReset} className={styles.resetBtn}>{t('theme.reset')}</button>
                    <button onClick={handleSave} disabled={saving} className={styles.saveBtn}>
                        {saving ? '...' : t('theme.save')}
                    </button>
                </div>
            </header>

            <div className={styles.panels}>
                {/* Color Section */}
                <section className={styles.panel}>
                    <h3 className={styles.panelTitle}>🎨 {t('theme.colors')}</h3>
                    <div className={styles.colorGrid}>
                        {COLOR_FIELDS.map(({ key, labelKey }) => (
                            <div key={key} className={styles.colorField}>
                                <label>{t(labelKey)}</label>
                                <div className={styles.colorInputRow}>
                                    <input
                                        type="color"
                                        value={draft[key] || '#000000'}
                                        onChange={(e) => updateDraft(key, e.target.value)}
                                        className={styles.colorPicker}
                                    />
                                    <input
                                        type="text"
                                        value={draft[key] || ''}
                                        onChange={(e) => updateDraft(key, e.target.value)}
                                        className={styles.colorHex}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Typography Section */}
                <section className={styles.panel}>
                    <h3 className={styles.panelTitle}>✏️ {t('theme.typography')}</h3>
                    <div className={styles.fontGroup}>
                        <label>{t('theme.headingFont')}</label>
                        <select
                            value={draft.fontHeading}
                            onChange={(e) => updateDraft('fontHeading', e.target.value)}
                            className={styles.fontSelect}
                        >
                            {FONT_OPTIONS.map(f => (
                                <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>{f.label}</option>
                            ))}
                        </select>
                        <p className={styles.fontPreview} style={{ fontFamily: draft.fontHeading, fontSize: '1.5rem', fontWeight: 700 }}>
                            Heading Preview — शीर्षक पूर्वावलोकन
                        </p>
                    </div>
                    <div className={styles.fontGroup}>
                        <label>{t('theme.bodyFont')}</label>
                        <select
                            value={draft.fontBody}
                            onChange={(e) => updateDraft('fontBody', e.target.value)}
                            className={styles.fontSelect}
                        >
                            {FONT_OPTIONS.map(f => (
                                <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>{f.label}</option>
                            ))}
                        </select>
                        <p className={styles.fontPreview} style={{ fontFamily: draft.fontBody }}>
                            Body text preview. — बॉडी टेक्स्ट पूर्वावलोकन।
                        </p>
                    </div>
                </section>

                {/* Live Preview */}
                <section className={styles.panel}>
                    <h3 className={styles.panelTitle}>👁️ Live Preview</h3>
                    <div className={styles.previewCard} style={{ background: draft.colorBackground, borderColor: draft.colorBorder }}>
                        <div className={styles.previewHeader} style={{ background: draft.colorPrimary }}>
                            <span style={{ color: '#fff', fontFamily: draft.fontHeading, fontWeight: 700, fontSize: '1.2rem' }}>
                                Zinat Janseva Pratisthan
                            </span>
                        </div>
                        <div className={styles.previewBody} style={{ background: draft.colorSurface }}>
                            <h4 style={{ color: draft.colorPrimary, fontFamily: draft.fontHeading }}>Welcome to Our NGO</h4>
                            <p style={{ color: draft.colorTextMain, fontFamily: draft.fontBody }}>
                                Empowering communities through healthcare, education, and cultural enrichment.
                            </p>
                            <p style={{ color: draft.colorTextMuted, fontFamily: draft.fontBody, fontSize: '0.85rem' }}>
                                Serving since establishment.
                            </p>
                            <button style={{
                                background: draft.colorAccent,
                                color: '#fff',
                                border: 'none',
                                padding: '0.6rem 1.5rem',
                                borderRadius: draft.radiusSm,
                                fontWeight: 600,
                                marginTop: '0.75rem',
                                cursor: 'pointer'
                            }}>
                                Donate Now
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ThemeDesigner;
