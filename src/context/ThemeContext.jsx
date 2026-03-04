import { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';

const ThemeContext = createContext();

const DEFAULT_THEME = {
    colorPrimary: '#0c4a6e',
    colorSecondary: '#0f172a',
    colorAccent: '#10b981',
    colorAccentHover: '#059669',
    colorBackground: '#ffffff',
    colorSurface: '#f8fafc',
    colorTextMain: '#334155',
    colorTextMuted: '#64748b',
    colorBorder: '#e2e8f0',
    fontHeading: "'Outfit', sans-serif",
    fontBody: "'Inter', sans-serif",
    radiusSm: '0.5rem',
    radiusMd: '1rem',
    radiusLg: '1.5rem',
};

const CSS_VAR_MAP = {
    colorPrimary: '--color-primary',
    colorSecondary: '--color-secondary',
    colorAccent: '--color-accent',
    colorAccentHover: '--color-accent-hover',
    colorBackground: '--color-background',
    colorSurface: '--color-surface',
    colorTextMain: '--color-text-main',
    colorTextMuted: '--color-text-muted',
    colorBorder: '--color-border',
    fontHeading: '--font-heading',
    fontBody: '--font-sans',
    radiusSm: '--radius-sm',
    radiusMd: '--radius-md',
    radiusLg: '--radius-lg',
};

const applyTheme = (theme) => {
    const root = document.documentElement;
    Object.entries(CSS_VAR_MAP).forEach(([key, cssVar]) => {
        if (theme[key]) {
            root.style.setProperty(cssVar, theme[key]);
        }
    });
};

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(DEFAULT_THEME);

    useEffect(() => {
        // Try to fetch theme; if permissions fail, use defaults silently
        const loadTheme = async () => {
            try {
                const snap = await getDoc(doc(db, 'settings', 'theme'));
                if (snap.exists()) {
                    const merged = { ...DEFAULT_THEME, ...snap.data() };
                    setTheme(merged);
                    applyTheme(merged);
                }
            } catch (err) {
                // Permissions error or network issue — just use defaults
                console.warn('Theme load skipped (using defaults):', err.message);
            }
        };
        loadTheme();
    }, []);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, DEFAULT_THEME, applyTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
export default ThemeContext;
