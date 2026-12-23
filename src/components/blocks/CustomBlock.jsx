import { useState } from 'react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import ScrollReveal from '../ui/ScrollReveal';
import styles from './Blocks.module.css';

const CustomBlock = ({ data, editMode, onUpdate }) => {
    const [showImgUpload, setShowImgUpload] = useState(false);
    const d = data || {
        title: 'Custom Section',
        content: 'Add your content here...',
        bgColor: '#ffffff',
        textColor: '#334155',
        image: '',
        layout: 'text-only',
    };

    const update = (key, val) => onUpdate?.({ ...d, [key]: val });

    const layouts = [
        { value: 'text-only', label: 'Text Only' },
        { value: 'text-left-image-right', label: 'Text + Image (Right)' },
        { value: 'image-left-text-right', label: 'Image + Text (Right)' },
        { value: 'full-image-bg', label: 'Full Image Background' },
        { value: 'centered', label: 'Centered Content' },
    ];

    const isImageLayout = d.layout && d.layout !== 'text-only' && d.layout !== 'centered';
    const isFullBg = d.layout === 'full-image-bg';

    const sectionStyle = {
        backgroundColor: isFullBg ? 'transparent' : (d.bgColor || '#ffffff'),
        color: d.textColor || '#334155',
        backgroundImage: isFullBg && d.image ? `url(${d.image})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
    };

    return (
        <section className={styles.customSection} style={sectionStyle}>
            {isFullBg && d.image && <div className={styles.customOverlay} />}
            <div className={`container ${styles.customInner}`} style={{ position: 'relative', zIndex: 2 }}>
                {editMode && (
                    <div className={styles.customToolbar}>
                        <select value={d.layout || 'text-only'} onChange={(e) => update('layout', e.target.value)} className={styles.customSelect}>
                            {layouts.map((l) => (
                                <option key={l.value} value={l.value}>{l.label}</option>
                            ))}
                        </select>
                        <input type="color" value={d.bgColor || '#ffffff'} onChange={(e) => update('bgColor', e.target.value)} title="Background Color" />
                        <input type="color" value={d.textColor || '#334155'} onChange={(e) => update('textColor', e.target.value)} title="Text Color" />
                        {isImageLayout && (
                            <button type="button" onClick={() => setShowImgUpload(true)} className={styles.customImgBtn}>
                                Image
                            </button>
                        )}
                    </div>
                )}

                <ScrollReveal>
                    <div className={styles[`customLayout_${d.layout || 'text-only'}`] || styles.customLayout_textOnly}>
                        <div className={styles.customText}>
                            {editMode ? (
                                <>
                                    <input
                                        className={styles.customTitleInput}
                                        value={d.title || ''}
                                        onChange={(e) => update('title', e.target.value)}
                                        placeholder="Section Title"
                                        style={{ color: isFullBg ? '#fff' : (d.textColor || '#334155') }}
                                    />
                                    <textarea
                                        className={styles.customContentInput}
                                        value={d.content || ''}
                                        onChange={(e) => update('content', e.target.value)}
                                        placeholder="Section content..."
                                        rows={5}
                                        style={{ color: isFullBg ? '#fff' : (d.textColor || '#334155') }}
                                    />
                                </>
                            ) : (
                                <>
                                    {d.title && (
                                        <h2 className={styles.customTitle} style={{ color: isFullBg ? '#fff' : 'inherit' }}>
                                            {d.title}
                                        </h2>
                                    )}
                                    {d.content && (
                                        <div
                                            className={styles.customContent}
                                            style={{
                                                color: isFullBg ? 'rgba(255,255,255,0.92)' : 'inherit',
                                                whiteSpace: 'pre-wrap',
                                            }}
                                        >
                                            {d.content}
                                        </div>
                                    )}
                                </>
                            )}
                        </div>

                        {isImageLayout && !isFullBg && d.image && (
                            <div className={styles.customImage}>
                                <img src={d.image} alt={d.title || 'Custom section'} loading="lazy" referrerPolicy="no-referrer" />
                            </div>
                        )}
                    </div>
                </ScrollReveal>
            </div>

            {showImgUpload && (
                <ImageUploadOverlay
                    currentUrl={d.image}
                    onUpload={(url) => {
                        update('image', url);
                        setShowImgUpload(false);
                    }}
                    onCancel={() => setShowImgUpload(false)}
                />
            )}
        </section>
    );
};

export default CustomBlock;
