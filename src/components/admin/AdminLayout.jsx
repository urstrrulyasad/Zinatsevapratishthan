import { useState, useEffect } from 'react';
import { Outlet, Navigate, useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../../firebase';
import { LogOut, ShieldCheck, Heart } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './AdminLayout.module.css';

const AdminLayout = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { lang, setLang, t, SUPPORTED_LANGS, LANGUAGES } = useLanguage();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/admin/login');
        } catch (error) {
            console.error("Logout error", error);
        }
    };

    if (loading) {
        return (
            <div className={styles.loadingScreen}>
                <div className={styles.spinner}></div>
                <p>{t('common.loading')}</p>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <div className={styles.adminLayout}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.brand}>
                    <div className={styles.iconContainer}>
                        <Heart size={20} className={styles.logoIcon} strokeWidth={2.5} />
                    </div>
                    <h2>{t('admin.title')}</h2>
                </div>

                <div className={styles.userInfo}>
                    <ShieldCheck size={18} className={styles.roleIcon} />
                    <span>{t('admin.authorized')}</span>
                    <small>{user.email}</small>
                </div>

                <nav className={styles.navMenu}>
                    <div className={styles.activeMenu} onClick={() => navigate('/admin/dashboard')} style={{ cursor: 'pointer' }}>
                        {t('admin.dashboard')}
                    </div>
                    <div className={styles.activeMenu} onClick={() => navigate('/admin/editor')} style={{ cursor: 'pointer' }}>
                        {t('admin.editor')}
                    </div>
                    <div className={styles.activeMenu} onClick={() => navigate('/admin/theme')} style={{ cursor: 'pointer' }}>
                        {t('admin.theme')}
                    </div>
                    <div className={styles.activeMenu} onClick={() => navigate('/admin/donate-config')} style={{ cursor: 'pointer' }}>
                        💳 Donate Page
                    </div>
                </nav>

                <div className={styles.logoutWrapper}>
                    <button onClick={handleLogout} className={styles.logoutBtn}>
                        <LogOut size={18} />
                        {t('admin.logout')}
                    </button>
                    <button onClick={() => navigate('/')} className={styles.viewSiteBtn}>
                        {t('admin.viewSite')}
                    </button>
                </div>
            </aside>

            {/* Main Content Area where child routes render */}
            <main className={styles.mainContent}>
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
