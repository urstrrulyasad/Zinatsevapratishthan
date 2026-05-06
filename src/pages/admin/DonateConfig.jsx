import { useState, useEffect } from 'react';
import { db, storage } from '../../supabase';
import { useLanguage } from '../../context/LanguageContext';
import ImageUploadOverlay from '../../components/admin/ImageUploadOverlay';
import styles from './DonateConfig.module.css';

const DEFAULT_CONFIG = {
    upiId: 'zinatngo@sbi',
    accountName: 'Zinat Janseva Pratisthan',
    bankName: 'State Bank of India',
    accountNumber: '000000000000',
    ifscCode: 'SBIN0000000',
    branch: 'Latur Main Branch',
    qrImageUrl: '',
    headerTitle: 'Empower Change Today',
    headerSubtitle: 'Your contribution directly supports our free medical camps, affordable MRI/CT scans, and educational initiatives for those in need.',
    trustBanner: 'Transparency Commitment: 100% of your donation is utilized for our active social programs. Donations to Zinat Janseva Pratisthan are eligible for tax exemption under section 80G of the Income Tax Act.',
};

const DonateConfig = () => {
    const { t } = useLanguage();
    const [config, setConfig] = useState(DEFAULT_CONFIG);
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [showQrUpload, setShowQrUpload] = useState(false);

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await db.from('settings').select('data').eq('id', 'global').single();
                if (data && data.data && data.data.donationPage) {
                    setConfig(prev => ({ ...prev, ...data.data.donationPage }));
                }
            } catch (err) {
                console.error('Failed to load donation config', err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const updateField = (key, val) => {
        setConfig(prev => ({ ...prev, [key]: val }));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            // Check for QR image change to cleanup Storage
            const { data: latest } = await db.from('settings').select('data').eq('id', 'global').single();
            const currentData = latest?.data || {};

            if (latest) {
                const oldUrl = currentData.donationPage?.qrImageUrl;
                const newUrl = config.qrImageUrl;

                // If URL changed and old one was a Supabase URL, delete it
                if (oldUrl && oldUrl !== newUrl && oldUrl.includes('supabase.co')) {
                    try {
                        const filePath = oldUrl.split('/images/')[1];
                        if (filePath) {
                            await storage.from('images').remove([filePath]);
                            console.log('Cleanup: Deleted old QR image', filePath);
                        }
                    } catch (e) {
                        console.warn('Cleanup failed for QR URL:', oldUrl, e);
                    }
                }
            }

            const mergedData = { ...currentData, donationPage: config };
            const { error } = await db.from('settings').upsert({
                id: 'global',
                data: mergedData,
                updated_at: new Date().toISOString()
            });

            if (error) throw error;
            alert('Donation page settings saved successfully!');
        } catch (err) {
            console.error('Failed to save donation config', err);
            alert('Failed to save. ' + (err.message || 'Check permissions.'));
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className={styles.loading}>Loading...</div>;

    const qrPreview = config.qrImageUrl || `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent(config.accountName)}`;

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div>
                    <h2>💳 Donation Page Configuration</h2>
                    <p className={styles.subtitle}>Edit your donation page content, payment details, and QR code</p>
                </div>
                <button onClick={handleSave} disabled={saving} className={styles.saveBtn}>
                    {saving ? 'Saving...' : '💾 Save Changes'}
                </button>
            </header>

            <div className={styles.grid}>
                {/* Left: Page Content */}
                <section className={styles.card}>
                    <h3>📄 Page Content</h3>
                    <div className={styles.field}>
                        <label>Page Title</label>
                        <input type="text" value={config.headerTitle} onChange={e => updateField('headerTitle', e.target.value)} />
                    </div>
                    <div className={styles.field}>
                        <label>Page Subtitle</label>
                        <textarea rows="3" value={config.headerSubtitle} onChange={e => updateField('headerSubtitle', e.target.value)} />
                    </div>
                    <div className={styles.field}>
                        <label>Trust/Tax Banner</label>
                        <textarea rows="3" value={config.trustBanner} onChange={e => updateField('trustBanner', e.target.value)} />
                    </div>
                </section>

                {/* Right: QR Code */}
                <section className={styles.card}>
                    <h3>📱 QR Code & UPI</h3>
                    <div className={styles.qrPreviewBox}>
                        <img src={qrPreview} alt="QR Preview" className={styles.qrImg} />
                        <div className={styles.qrActions}>
                            <button onClick={() => setShowQrUpload(true)} className={styles.uploadBtn}>
                                📤 Upload Custom QR Image
                            </button>
                            {config.qrImageUrl && (
                                <button onClick={() => updateField('qrImageUrl', '')} className={styles.clearBtn}>
                                    ✕ Remove (use auto-generated)
                                </button>
                            )}
                        </div>
                        <small className={styles.hint}>
                            {config.qrImageUrl ? '✅ Using custom uploaded QR image' : '🔄 Auto-generated from UPI ID below'}
                        </small>
                    </div>
                    <div className={styles.field}>
                        <label>UPI ID</label>
                        <input type="text" value={config.upiId} onChange={e => updateField('upiId', e.target.value)} placeholder="yourname@bank" />
                    </div>

                    {showQrUpload && (
                        <ImageUploadOverlay
                            currentUrl={config.qrImageUrl}
                            onUpload={(url) => { updateField('qrImageUrl', url); setShowQrUpload(false); }}
                            onCancel={() => setShowQrUpload(false)}
                        />
                    )}
                </section>

                {/* Bottom: Bank Details */}
                <section className={styles.card} style={{ gridColumn: '1 / -1' }}>
                    <h3>🏦 Bank Transfer Details</h3>
                    <div className={styles.bankGrid}>
                        <div className={styles.field}>
                            <label>Account Name</label>
                            <input type="text" value={config.accountName} onChange={e => updateField('accountName', e.target.value)} />
                        </div>
                        <div className={styles.field}>
                            <label>Bank Name</label>
                            <input type="text" value={config.bankName} onChange={e => updateField('bankName', e.target.value)} />
                        </div>
                        <div className={styles.field}>
                            <label>Account Number</label>
                            <input type="text" value={config.accountNumber} onChange={e => updateField('accountNumber', e.target.value)} />
                        </div>
                        <div className={styles.field}>
                            <label>IFSC Code</label>
                            <input type="text" value={config.ifscCode} onChange={e => updateField('ifscCode', e.target.value)} />
                        </div>
                        <div className={styles.field}>
                            <label>Branch</label>
                            <input type="text" value={config.branch} onChange={e => updateField('branch', e.target.value)} />
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default DonateConfig;
