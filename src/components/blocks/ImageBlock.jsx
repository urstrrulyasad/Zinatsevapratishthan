import { useState } from 'react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import styles from './Blocks.module.css';

const ImageBlock = ({ data, editMode, onUpdate }) => {
    const [uploadingImage, setUploadingImage] = useState(false);

    const handleEdit = (field, value) => {
        if (editMode && onUpdate) onUpdate({ ...data, [field]: value });
    };

    const handleImageUpload = (url) => {
        handleEdit('url', url);
        setUploadingImage(false);
    };

    return (
        <section className={styles.imageBlock}>
            <div className={styles.imageContainer}>
                <div className={styles.imageWrapper}>
                    <img src={data.url || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800'} alt={data.caption || 'Image'} />
                    {editMode && (
                        <div className={styles.imageEditOverlay} onClick={() => setUploadingImage(true)}>
                            <span>📷 Click to change image</span>
                        </div>
                    )}
                </div>
                {data.caption && (
                    <p
                        className={styles.imageCaption}
                        contentEditable={editMode}
                        suppressContentEditableWarning
                        onBlur={(e) => handleEdit('caption', e.target.innerText)}
                    >{data.caption}</p>
                )}
            </div>

            {uploadingImage && (
                <ImageUploadOverlay
                    currentUrl={data.url}
                    onUpload={handleImageUpload}
                    onCancel={() => setUploadingImage(false)}
                />
            )}
        </section>
    );
};

export default ImageBlock;
