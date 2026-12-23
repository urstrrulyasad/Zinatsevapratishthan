import { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../supabase';

const ThemeContext = createContext();

const DEFAULT_THEME = {
    colorPrimary: '#263b52',
    colorSecondary: '#131e29',
    colorAccent: '#8e6e2e',
    colorAccentHover: '#755822',
    colorBackground: '#ffffff',
    colorSurface: '#f2f4f6',
    colorTextMain: '#1f2a35',
    colorTextMuted: '#51606e',
    colorBorder: '#dce1e7',
    fontHeading: "'Lora', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', sans-serif",
    radiusSm: '0.25rem',
    radiusMd: '0.5rem',
    radiusLg: '0.625rem',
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
                const { data } = await db.from('settings').select('data').eq('id', 'theme').single();
                if (data && data.data) {
                    const merged = { ...DEFAULT_THEME, ...data.data };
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
