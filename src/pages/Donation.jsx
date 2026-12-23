import { Heart, Landmark, Smartphone, Copy, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { db } from '../supabase';
import ScrollReveal from '../components/ui/ScrollReveal';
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
    const [copiedField, setCopiedField] = useState(null);
    const [config, setConfig] = useState(DEFAULT_DONATE);

    useEffect(() => {
        const load = async () => {
            try {
                const { data: res } = await db.from('settings').select('data').eq('id', 'global').single();
                if (res && res.data && res.data.donationPage) {
                    setConfig((prev) => ({ ...prev, ...res.data.donationPage }));
                }
            } catch (err) {
                console.error('Failed to load donation config', err);
            }
        };
        load();
    }, []);

    const copyToClipboard = (text, field) => {
        navigator.clipboard?.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const qrUrl =
        config.qrImageUrl ||
        `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent(config.accountName)}`;

    return (
        <main className={styles.donationPage}>
            <section className={styles.heroBand}>
                <div className={`container ${styles.headerSection}`}>
                    <div className={styles.iconContainer} aria-hidden="true">
                        <Heart size={28} />
                    </div>
                    <h1 className={styles.mainTitle}>{config.headerTitle}</h1>
                    <p className={styles.subtitle}>{config.headerSubtitle}</p>
                </div>
            </section>

            <div className={`container ${styles.contentWrapper}`}>
                <div className={styles.grid}>
                    <ScrollReveal className={styles.cardReveal}>
                        <div className={styles.qrCard}>
                            <h2 className={styles.cardTitle}>
                                <Smartphone size={20} className={styles.titleIcon} />
                                <span>Scan &amp; Donate</span>
                            </h2>
                            <p className={styles.cardDesc}>Fast UPI payment via GPay, PhonePe, or Paytm</p>

                            <div className={styles.qrContainer}>
                                <img
                                    src={qrUrl}
                                    alt="Donation QR Code"
                                    className={styles.qrImage}
                                    referrerPolicy="no-referrer"
                                />
                            </div>

                            <div className={styles.copyBox}>
                                <span className={styles.copyLabel}>UPI</span>
                                <span className={`${styles.copyText} notranslate`} translate="no">{config.upiId}</span>
                                <button
                                    type="button"
                                    className={styles.iconBtn}
                                    onClick={() => copyToClipboard(config.upiId, 'upi')}
                                    aria-label="Copy UPI ID"
                                >
                                    {copiedField === 'upi' ? (
                                        <span className={styles.copiedState}>
                                            <CheckCircle2 size={16} /> Copied
                                        </span>
                                    ) : (
                                        <Copy size={17} />
                                    )}
                                </button>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={100} className={styles.cardReveal}>
                        <div className={styles.bankCard}>
                            <h2 className={styles.cardTitle}>
                                <Landmark size={20} className={styles.titleIcon} />
                                <span>Direct Bank Transfer</span>
                            </h2>
                            <p className={styles.cardDesc}>For NEFT, RTGS, or IMPS transactions</p>

                            <dl className={styles.bankDetailsList}>
                                <div className={styles.detailItem}>
                                    <dt className={styles.itemLabel}>Account Name</dt>
                                    <dd className={styles.itemValue}>{config.accountName}</dd>
                                </div>

                                <div className={styles.detailItem}>
                                    <dt className={styles.itemLabel}>Bank Name</dt>
                                    <dd className={styles.itemValue}>{config.bankName}</dd>
                                </div>

                                <div className={styles.detailItem}>
                                    <dt className={styles.itemLabel}>Account Number</dt>
                                    <dd className={styles.flexValue}>
                                        <span className={`${styles.itemValue} ${styles.tabular} notranslate`} translate="no">{config.accountNumber}</span>
                                        <button
                                            type="button"
                                            className={styles.iconBtn}
                                            onClick={() => copyToClipboard(config.accountNumber, 'account')}
                                            aria-label="Copy Account Number"
                                        >
                                            {copiedField === 'account' ? (
                                                <span className={styles.copiedState}>
                                                    <CheckCircle2 size={16} /> Copied
                                                </span>
                                            ) : (
                                                <Copy size={17} />
                                            )}
                                        </button>
                                    </dd>
                                </div>

                                <div className={styles.detailItem}>
                                    <dt className={styles.itemLabel}>IFSC Code</dt>
                                    <dd className={styles.flexValue}>
                                        <span className={`${styles.itemValue} ${styles.tabular} notranslate`} translate="no">{config.ifscCode}</span>
                                        <button
                                            type="button"
                                            className={styles.iconBtn}
                                            onClick={() => copyToClipboard(config.ifscCode, 'ifsc')}
                                            aria-label="Copy IFSC Code"
                                        >
                                            {copiedField === 'ifsc' ? (
                                                <span className={styles.copiedState}>
                                                    <CheckCircle2 size={16} /> Copied
                                                </span>
                                            ) : (
                                                <Copy size={17} />
                                            )}
                                        </button>
                                    </dd>
                                </div>

                                <div className={styles.detailItem}>
                                    <dt className={styles.itemLabel}>Branch</dt>
                                    <dd className={styles.itemValue}>{config.branch}</dd>
                                </div>
                            </dl>
                        </div>
                    </ScrollReveal>
                </div>

                <ScrollReveal delay={160} className={styles.trustBanner}>
                    <ShieldCheck size={22} className={styles.trustIcon} />
                    <p>{config.trustBanner}</p>
                </ScrollReveal>
            </div>
        </main>
    );
};

export default Donation;
