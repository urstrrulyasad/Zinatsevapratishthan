import { createContext, useContext, useState, useCallback } from 'react';
import translations, { LANGUAGES } from '../i18n/translations';

const LanguageContext = createContext();

const SUPPORTED_LANGS = Object.keys(LANGUAGES);

export const LanguageProvider = ({ children }) => {
    const [lang, setLangState] = useState(() => {
        const saved = localStorage.getItem('site_language');
        return SUPPORTED_LANGS.includes(saved) ? saved : 'en';
    });

    const setLang = (newLang) => {
        if (SUPPORTED_LANGS.includes(newLang)) {
            setLangState(newLang);
            localStorage.setItem('site_language', newLang);
        }
    };

    const t = useCallback((key) => {
        return translations[lang]?.[key] || translations['en']?.[key] || key;
    }, [lang]);

    return (
        <LanguageContext.Provider value={{ lang, setLang, t, SUPPORTED_LANGS, LANGUAGES }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
export default LanguageContext;
