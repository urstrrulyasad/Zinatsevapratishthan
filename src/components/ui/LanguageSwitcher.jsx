import { useState, useRef, useEffect, useMemo } from 'react';
import { Globe, Search, Check, ChevronDown, Loader2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './LanguageSwitcher.module.css';

const PRIORITY_CODES = ['en', 'mr', 'hi', 'ur', 'gu', 'kn', 'te', 'ta', 'bn', 'ml', 'pa'];

const LanguageSwitcher = ({ variant = 'navbar', onSelect }) => {
    const { lang, setLang, LANGUAGES, SUPPORTED_LANGS, isTranslating } = useLanguage();
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const wrapperRef = useRef(null);
    const searchRef = useRef(null);

    const current = LANGUAGES[lang] || LANGUAGES.en;

    useEffect(() => {
        if (!open) return;

        const handleOutside = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        const handleKey = (e) => {
            if (e.key === 'Escape') setOpen(false);
        };

        document.addEventListener('mousedown', handleOutside);
        document.addEventListener('keydown', handleKey);
        const focusTimer = setTimeout(() => searchRef.current?.focus(), 60);

        return () => {
            document.removeEventListener('mousedown', handleOutside);
            document.removeEventListener('keydown', handleKey);
            clearTimeout(focusTimer);
        };
    }, [open]);

    const filteredGroups = useMemo(() => {
        const q = query.trim().toLowerCase();
        const matches = (code) => {
            if (!q) return true;
            const meta = LANGUAGES[code];
            return (
                code.toLowerCase().includes(q) ||
                meta.name.toLowerCase().includes(q) ||
                meta.native.toLowerCase().includes(q)
            );
        };

        const popular = PRIORITY_CODES.filter((c) => SUPPORTED_LANGS.includes(c) && matches(c));
        const others = SUPPORTED_LANGS.filter((c) => !PRIORITY_CODES.includes(c) && matches(c));

        return { popular, others, total: popular.length + others.length };
    }, [query, LANGUAGES, SUPPORTED_LANGS]);

    const handleChoose = (code) => {
        setLang(code);
        setOpen(false);
        setQuery('');
        onSelect?.(code);
    };

    const renderOption = (code) => {
        const meta = LANGUAGES[code];
        const active = code === lang;
        return (
            <button
                key={code}
                type="button"
                role="option"
                aria-selected={active}
                className={`${styles.option} ${active ? styles.optionActive : ''}`}
                onClick={() => handleChoose(code)}
            >
                <span className={styles.optionLeft}>
                    <span className={styles.flag} aria-hidden="true">{meta.flag}</span>
                    <span className={styles.names}>
                        <span className={styles.nativeName}>{meta.native}</span>
                        {meta.native !== meta.name && (
                            <span className={styles.englishName}>{meta.name}</span>
                        )}
                    </span>
                </span>
                {active && <Check size={16} className={styles.checkIcon} />}
            </button>
        );
    };

    return (
        <div
            ref={wrapperRef}
            className={`${styles.wrapper} ${variant === 'drawer' ? styles.drawerWrapper : ''} notranslate`}
            translate="no"
        >
            <button
                type="button"
                className={`${styles.trigger} ${variant === 'drawer' ? styles.drawerTrigger : ''} ${open ? styles.triggerOpen : ''}`}
                onClick={() => setOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label="Choose language"
            >
                {isTranslating ? (
                    <Loader2 size={16} className={styles.spinner} />
                ) : (
                    <Globe size={16} className={styles.globeIcon} />
                )}
                <span className={styles.triggerText}>
                    {variant === 'drawer' ? `${current.native} (${current.name})` : current.name === 'English' ? 'EN' : current.native}
                </span>
                <ChevronDown size={14} className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} />
            </button>

            {open && (
                <div
                    className={`${styles.popover} ${variant === 'drawer' ? styles.drawerPopover : ''}`}
                    role="dialog"
                    aria-label="Select website language"
                >
                    <div className={styles.searchRow}>
                        <Search size={15} className={styles.searchIcon} />
                        <input
                            ref={searchRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search 46 languages..."
                            className={styles.searchInput}
                        />
                    </div>

                    <div className={styles.list} role="listbox" aria-label="Languages">
                        {filteredGroups.popular.length > 0 && (
                            <div className={styles.group}>
                                <div className={styles.groupLabel}>Popular</div>
                                {filteredGroups.popular.map(renderOption)}
                            </div>
                        )}

                        {filteredGroups.others.length > 0 && (
                            <div className={styles.group}>
                                <div className={styles.groupLabel}>All languages</div>
                                {filteredGroups.others.map(renderOption)}
                            </div>
                        )}

                        {filteredGroups.total === 0 && (
                            <p className={styles.empty}>No languages match &ldquo;{query}&rdquo;</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default LanguageSwitcher;
