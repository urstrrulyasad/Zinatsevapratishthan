import { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';
import styles from './EditorModal.module.css';

const EditorModal = ({ isOpen, onClose, onSave, item, fields, title }) => {
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Initialize form data when item changes or modal opens
    useEffect(() => {
        if (item) {
            setFormData(item);
        } else {
            // New item initialization based on fields
            const initialData = {};
            fields.forEach(f => { initialData[f.name] = f.defaultValue || ''; });
            setFormData(initialData);
        }
    }, [item, fields, isOpen]);

    const handleChange = (e, fieldName) => {
        setFormData(prev => ({ ...prev, [fieldName]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await onSave(formData);
            onClose();
        } catch (err) {
            console.error("Save error:", err);
            setError("Failed to save changes. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <div className={styles.modalHeader}>
                    <h2>{title}</h2>
                    <button onClick={onClose} className={styles.closeBtn}>
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className={styles.formContainer}>
                    {error && (
                        <div className={styles.errorAlert}>
                            <AlertCircle size={18} />
                            <span>{error}</span>
                        </div>
                    )}

                    <div className={styles.fieldsGrid}>
                        {fields.map(field => (
                            <div key={field.name} className={styles.inputGroup}>
                                <label htmlFor={field.name}>{field.label}</label>
                                {field.type === 'textarea' ? (
                                    <textarea
                                        id={field.name}
                                        value={formData[field.name] || ''}
                                        onChange={(e) => handleChange(e, field.name)}
                                        required={field.required}
                                        rows={4}
                                    />
                                ) : (
                                    <input
                                        type={field.type || 'text'}
                                        id={field.name}
                                        value={formData[field.name] || ''}
                                        onChange={(e) => handleChange(e, field.name)}
                                        required={field.required}
                                    />
                                )}
                                {field.helpText && <small className={styles.helpText}>{field.helpText}</small>}
                            </div>
                        ))}
                    </div>

                    <div className={styles.modalFooter}>
                        <button type="button" onClick={onClose} className={styles.cancelBtn} disabled={loading}>
                            Cancel
                        </button>
                        <button type="submit" className={styles.saveBtn} disabled={loading}>
                            {loading ? 'Saving...' : (
                                <>
                                    <Save size={18} />
                                    Save Changes
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditorModal;
