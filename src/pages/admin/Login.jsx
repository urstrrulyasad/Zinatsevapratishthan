import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../../supabase';
import { ShieldAlert, LogIn, Heart } from 'lucide-react';
import styles from './Login.module.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { error: signInError } = await auth.signInWithPassword({ email, password });
            if (signInError) throw signInError;
            navigate('/admin/editor'); // Dashboard is hidden now
        } catch (err) {
            console.error("Login failed:", err);
            setError('Invalid email or password. You must be an authorized admin to access this portal.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.loginContainer}>
            <div className={styles.loginCard}>
                <div className={styles.header}>
                    <div className={styles.iconContainer}>
                        <Heart size={28} className={styles.logoIcon} strokeWidth={2.5} />
                    </div>
                    <h2>Zinat Admin Portal</h2>
                    <p>Secure Content Management System</p>
                </div>

                <form onSubmit={handleLogin} className={styles.form}>
                    {error && (
                        <div className={styles.errorMessage}>
                            <ShieldAlert size={18} />
                            <span>{error}</span>
                        </div>
                    )}

                    <div className={styles.inputGroup}>
                        <label htmlFor="email">Admin Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@zinatngo.org"
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button type="submit" className={styles.loginBtn} disabled={loading}>
                        {loading ? 'Authenticating...' : (
                            <>
                                <LogIn size={18} />
                                Access Dashboard
                            </>
                        )}
                    </button>
                </form>

                <div className={styles.footer}>
                    <button type="button" onClick={() => navigate('/')} className={styles.backBtn}>
                        &larr; Return to Public Website
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
