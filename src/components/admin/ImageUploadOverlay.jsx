import { useState, useRef } from 'react';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '../../firebase';
import { UploadCloud, Link as LinkIcon, X } from 'lucide-react';
import styles from './ImageUploadOverlay.module.css';

const ImageUploadOverlay = ({ currentUrl, onUpload, onCancel }) => {
    const [mode, setMode] = useState('choose'); // 'choose', 'url', 'upload'
    const [inputUrl, setInputUrl] = useState(currentUrl || '');
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const fileInputRef = useRef(null);

    const handleUrlSubmit = (e) => {
        e.preventDefault();
        if (inputUrl.trim()) onUpload(inputUrl.trim());
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Basic validation
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            alert('File is too large. Maximum size is 5MB.');
            return;
        }

        setUploading(true);
        setMode('uploading');

        // Create a unique filename
        const filename = `cms_images/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
        const storageRef = ref(storage, filename);

        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on('state_changed',
            (snapshot) => {
                const prog = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setProgress(Math.round(prog));
            },
            (error) => {
                console.error("Upload failed", error);
                alert('Upload failed: ' + error.message);
                setUploading(false);
                setMode('choose');
            },
            async () => {
                const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                setUploading(false);
                onUpload(downloadURL);
            }
        );
    };

    return (
        <div className={styles.overlayActive}>
            <div className={styles.dialog}>
                <button className={styles.closeBtn} onClick={onCancel}>
                    <X size={20} />
                </button>

                <h3>Change Image</h3>

                {mode === 'choose' && (
                    <div className={styles.optionsGrid}>
                        <button className={styles.optionCard} onClick={() => setMode('url')}>
                            <LinkIcon size={32} />
                            <span>Paste Image URL</span>
                        </button>
                        <button className={styles.optionCard} onClick={() => fileInputRef.current?.click()}>
                            <UploadCloud size={32} />
                            <span>Upload from Computer</span>
                        </button>
                        <input
                            type="file"
                            accept="image/png, image/jpeg, image/webp"
                            ref={fileInputRef}
                            onChange={handleFileUpload}
                            style={{ display: 'none' }}
                        />
                    </div>
                )}

                {mode === 'url' && (
                    <form onSubmit={handleUrlSubmit} className={styles.urlForm}>
                        <input
                            type="url"
                            value={inputUrl}
                            onChange={(e) => setInputUrl(e.target.value)}
                            placeholder="https://..."
                            required
                            autoFocus
                        />
                        <div className={styles.btnRow}>
                            <button type="button" onClick={() => setMode('choose')} className={styles.cancelLink}>Back</button>
                            <button type="submit" className={styles.saveBtn}>Apply URL</button>
                        </div>
                    </form>
                )}

                {mode === 'uploading' && (
                    <div className={styles.uploadingState}>
                        <div className={styles.spinner}></div>
                        <p>Uploading... {progress}%</p>
                        <div className={styles.progressBar}>
                            <div className={styles.progressFill} style={{ width: `${progress}%` }}></div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageUploadOverlay;
