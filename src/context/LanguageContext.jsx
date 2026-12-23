import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import translations, { LANGUAGES } from '../i18n/translations';

const LanguageContext = createContext();

const SUPPORTED_LANGS = Object.keys(LANGUAGES);
const RTL_LANGS = new Set(['ar', 'ur', 'he', 'fa']);

const GOOGLE_LANG_MAP = {
    zh: 'zh-CN',
    he: 'iw',
    fil: 'tl',
};

const toGoogleCode = (code) => GOOGLE_LANG_MAP[code] || code;

const setGoogTransCookie = (targetCode) => {
    const host = window.location.hostname;
    const isLocal = host === 'localhost' || host === '127.0.0.1';
    const expiresPast = 'expires=Thu, 01 Jan 1970 00:00:00 UTC';

    if (!targetCode || targetCode === 'en') {
        document.cookie = `googtrans=; ${expiresPast}; path=/`;
        if (!isLocal) {
            document.cookie = `googtrans=; ${expiresPast}; path=/; domain=${host}`;
            document.cookie = `googtrans=; ${expiresPast}; path=/; domain=.${host}`;
        }
        return;
    }

    const value = `/en/${toGoogleCode(targetCode)}`;
    document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
    if (!isLocal) {
        document.cookie = `googtrans=${value}; path=/; domain=.${host}; SameSite=Lax`;
    }
};

// Aggressively keep every Google-injected UI node completely hidden while leaving .goog-te-combo usable
const suppressGoogleTranslateUI = () => {
    if (document.body) {
        if (document.body.style.top && document.body.style.top !== '0px') {
            document.body.style.setProperty('top', '0px', 'important');
        }
        if (document.body.style.marginTop && document.body.style.marginTop !== '0px') {
            document.body.style.setProperty('margin-top', '0px', 'important');
        }
    }

    const selectors = [
        'body > .skiptranslate',
        '.goog-te-banner-frame',
        'iframe.goog-te-banner-frame',
        'iframe.skiptranslate',
        '#goog-gt-tt',
        '.goog-te-balloon-frame',
        '.goog-te-gadget',
        '.goog-te-gadget-simple',
        '.goog-te-spinner-pos',
        '.VIpgJd-ZVi9od-ORHb-OEVmcd',
        '.VIpgJd-ZVi9od-aZ2wEe-wOHMyf',
        '.VIpgJd-ZVi9od-l4eHX-hSRGPd',
        '.VIpgJd-ZVi9od-ORHb',
        '[id^="goog-gt-"]',
    ];

    selectors.forEach((selector) => {
        document.querySelectorAll(selector).forEach((el) => {
            // Never remove #google_translate_element itself — only hide visually
            if (el.id === 'google_translate_element' || el.querySelector?.('.goog-te-combo')) {
                el.style.setProperty('position', 'fixed', 'important');
                el.style.setProperty('left', '-99999px', 'important');
                el.style.setProperty('top', '-99999px', 'important');
                el.style.setProperty('width', '0px', 'important');
                el.style.setProperty('height', '0px', 'important');
                el.style.setProperty('overflow', 'hidden', 'important');
                el.style.setProperty('opacity', '0', 'important');
                el.style.setProperty('visibility', 'hidden', 'important');
                el.style.setProperty('pointer-events', 'none', 'important');
                el.style.setProperty('clip-path', 'inset(100%)', 'important');
            } else {
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('visibility', 'hidden', 'important');
                el.style.setProperty('opacity', '0', 'important');
                el.style.setProperty('height', '0px', 'important');
                el.style.setProperty('pointer-events', 'none', 'important');
            }
        });
    });
};

const triggerGoogleTranslate = (targetLang, onTriggered, attempt = 0) => {
    const select = document.querySelector('.goog-te-combo');
    if (!select) {
        if (attempt < 20) {
            setTimeout(() => triggerGoogleTranslate(targetLang, onTriggered, attempt + 1), 220);
        } else {
            onTriggered?.(false);
        }
        return;
    }

    suppressGoogleTranslateUI();

    const desired = targetLang === 'en' ? '' : toGoogleCode(targetLang);

    if (desired && !Array.from(select.options).some((opt) => opt.value === desired)) {
        if (attempt < 14) {
            setTimeout(() => triggerGoogleTranslate(targetLang, onTriggered, attempt + 1), 250);
        } else {
            onTriggered?.(false);
        }
        return;
    }

    if (select.value !== desired) {
        select.value = desired;
        select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    onTriggered?.(true);
};

export const LanguageProvider = ({ children }) => {
    const [lang, setLangState] = useState(() => {
        const saved = localStorage.getItem('site_language');
        return SUPPORTED_LANGS.includes(saved) ? saved : 'en';
    });

    const [isTranslating, setIsTranslating] = useState(false);
    const [transitionInfo, setTransitionInfo] = useState(null);
    const finishTimerRef = useRef(null);
    const maxTimerRef = useRef(null);

    // Continuously suppress any Google Translate bar/dropdown/iframe injected dynamically
    useEffect(() => {
        suppressGoogleTranslateUI();

        const observer = new MutationObserver(() => {
            suppressGoogleTranslateUI();
        });

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class'],
        });

        const sweep = setInterval(suppressGoogleTranslateUI, 600);
        setTimeout(() => clearInterval(sweep), 12000);

        return () => {
            observer.disconnect();
            clearInterval(sweep);
        };
    }, []);

    // Keep html lang/dir synced and auto-apply saved language on initial load
    useEffect(() => {
        const isRtl = RTL_LANGS.has(lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
        setGoogTransCookie(lang);

        if (lang !== 'en') {
            triggerGoogleTranslate(lang);
        }
    }, [lang]);

    const clearTimers = () => {
        if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
        if (maxTimerRef.current) clearTimeout(maxTimerRef.current);
    };

    useEffect(() => () => clearTimers(), []);

    const finishTransition = useCallback((delayMs = 350) => {
        if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
        finishTimerRef.current = setTimeout(() => {
            suppressGoogleTranslateUI();
            setIsTranslating(false);
            setTransitionInfo(null);
            if (maxTimerRef.current) clearTimeout(maxTimerRef.current);
        }, delayMs);
    }, []);

    const setLang = useCallback((newLang) => {
        if (!SUPPORTED_LANGS.includes(newLang) || newLang === lang) return;

        clearTimers();

        const fromMeta = LANGUAGES[lang] || LANGUAGES.en;
        const toMeta = LANGUAGES[newLang] || LANGUAGES.en;

        setTransitionInfo({ from: fromMeta, to: toMeta });
        setIsTranslating(true);
        setLangState(newLang);
        localStorage.setItem('site_language', newLang);
        setGoogTransCookie(newLang);

        const startedAt = Date.now();
        const MIN_VISIBLE_MS = 1050;

        const scheduleFinish = () => {
            const elapsed = Date.now() - startedAt;
            const remaining = Math.max(MIN_VISIBLE_MS - elapsed, 250);
            finishTransition(remaining);
        };

        // Hard safety cap so the loader never hangs even if the external script is blocked
        maxTimerRef.current = setTimeout(() => {
            setIsTranslating(false);
            setTransitionInfo(null);
        }, 4200);

        if (newLang === 'en') {
            const select = document.querySelector('.goog-te-combo');
            if (select) {
                select.value = '';
                select.dispatchEvent(new Event('change', { bubbles: true }));
            }

            if (
                document.documentElement.classList.contains('translated-ltr') ||
                document.documentElement.classList.contains('translated-rtl')
            ) {
                setTimeout(() => window.location.reload(), 650);
                return;
            }

            scheduleFinish();
            return;
        }

        triggerGoogleTranslate(newLang, () => {
            scheduleFinish();
        });
    }, [lang, finishTransition]);

    const t = useCallback((key) => {
        return translations[lang]?.[key] || translations['en']?.[key] || key;
    }, [lang]);

    return (
        <LanguageContext.Provider
            value={{
                lang,
                setLang,
                t,
                SUPPORTED_LANGS,
                LANGUAGES,
                isTranslating,
                transitionInfo,
            }}
        >
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
export default LanguageContext;
