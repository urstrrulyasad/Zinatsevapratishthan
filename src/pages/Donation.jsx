import { Heart, Landmark, Smartphone, Copy, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import styles from './Donation.module.css';

const DEFAULT_DONATE = {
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

const Donation = () => {
    const [copiedUpi, setCopiedUpi] = useState(false);
    const [copiedAccount, setCopiedAccount] = useState(false);
    const [config, setConfig] = useState(DEFAULT_DONATE);

    useEffect(() => {
        const load = async () => {
            try {
                const snap = await getDoc(doc(db, 'settings', 'global'));
                if (snap.exists() && snap.data().donationPage) {
                    setConfig(prev => ({ ...prev, ...snap.data().donationPage }));
                }
            } catch (err) {
                console.error('Failed to load donation config', err);
            }
        };
        load();
    }, []);

    const copyToClipboard = (text, type) => {
        navigator.clipboard.writeText(text);
        if (type === 'upi') {
            setCopiedUpi(true);
            setTimeout(() => setCopiedUpi(false), 2000);
        } else {
            setCopiedAccount(true);
            setTimeout(() => setCopiedAccount(false), 2000);
        }
    };

    const qrUrl = config.qrImageUrl || `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent(config.accountName)}`;

    return (
        <main className={styles.donationPage}>
            <div className={`container ${styles.headerSection}`}>
                <div className={styles.iconContainer}>
                    <Heart size={40} className={styles.heartIcon} />
                </div>
                <h1 className={styles.mainTitle}>{config.headerTitle}</h1>
                <p className={styles.subtitle}>{config.headerSubtitle}</p>
                <div className={styles.decorativeLine}></div>
            </div>

            <div className={`container ${styles.contentWrapper}`}>
                <div className={styles.grid}>
                    {/* QR Code Section */}
                    <div className={styles.qrCard}>
                        <h2 className={styles.cardTitle}>
                            <Smartphone size={24} className={styles.titleIcon} /> Scan & Donate
                        </h2>
                        <p className={styles.cardDesc}>Fast and secure payment via any UPI app (GPay, PhonePe, Paytm)</p>

                        <div className={styles.qrContainer}>
                            <img
                                src={qrUrl}
                                alt="Donation QR Code"
                                className={styles.qrImage}
                            />
                            <div className={styles.scanCorners}></div>
                        </div>

                        <div className={styles.copyBox}>
                            <span className={styles.copyLabel}>UPI ID:</span>
                            <span className={styles.copyText}>{config.upiId}</span>
                            <button
                                className={styles.iconBtn}
                                onClick={() => copyToClipboard(config.upiId, 'upi')}
                                aria-label="Copy UPI ID"
                            >
                                {copiedUpi ? <CheckCircle2 size={18} color="var(--color-accent)" /> : <Copy size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Bank Transfer Section */}
                    <div className={styles.bankCard}>
                        <h2 className={styles.cardTitle}>
                            <Landmark size={24} className={styles.titleIcon} /> Direct Bank Transfer
                        </h2>
                        <p className={styles.cardDesc}>For NEFT, RTGS, or IMPS transactions</p>

                        <div className={styles.bankDetailsList}>
                            <div className={styles.detailItem}>
                                <span className={styles.itemLabel}>Account Name</span>
                                <span className={styles.itemValue}>{config.accountName}</span>
                            </div>

                            <div className={styles.detailItem}>
                                <span className={styles.itemLabel}>Bank Name</span>
                                <span className={styles.itemValue}>{config.bankName}</span>
                            </div>

                            <div className={styles.detailItem}>
                                <span className={styles.itemLabel}>Account Number</span>
                                <div className={styles.flexValue}>
                                    <span className={styles.itemValue}>{config.accountNumber}</span>
                                    <button
                                        className={styles.iconBtn}
                                        onClick={() => copyToClipboard(config.accountNumber, 'account')}
                                        aria-label="Copy Account Number"
                                    >
                                        {copiedAccount ? <CheckCircle2 size={18} color="var(--color-accent)" /> : <Copy size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className={styles.detailItem}>
                                <span className={styles.itemLabel}>IFSC Code</span>
                                <span className={styles.itemValue}>{config.ifscCode}</span>
                            </div>

                            <div className={styles.detailItem}>
                                <span className={styles.itemLabel}>Branch</span>
                                <span className={styles.itemValue}>{config.branch}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.trustBanner}>
                    <p>{config.trustBanner}</p>
                </div>
            </div>
        </main>
    );
};

export default Donation;
