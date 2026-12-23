import { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../supabase';

const ThemeContext = createContext();

const DEFAULT_THEME = {
    colorPrimary: '#14532d',
    colorSecondary: '#0f291e',
    colorAccent: '#b45309',
    colorAccentHover: '#92400e',
    colorBackground: '#ffffff',
    colorSurface: '#f6f7f4',
    colorTextMain: '#1f2924',
    colorTextMuted: '#526058',
    colorBorder: '#e0e4de',
    fontHeading: "'Lora', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', sans-serif",
    radiusSm: '0.375rem',
    radiusMd: '0.625rem',
    radiusLg: '0.875rem',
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
