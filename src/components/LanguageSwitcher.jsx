import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useIsMobile } from '../hooks/useIsMobile';

function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const isMobile = useIsMobile();

    const languages = [
        { code: 'en', label: 'English' },
        { code: 'pt', label: 'Português' },
        { code: 'es', label: 'Español' }
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isMobile && isOpen) return;

            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            if (isMobile) {
                document.body.style.overflow = 'hidden';
            }
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
            document.body.style.overflow = '';
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.body.style.overflow = '';
        };
    }, [isOpen, isMobile]);

    const handleSelect = (code) => {
        setLanguage(code);
        setIsOpen(false);
    };

    return (
        <div className="relative w-1/4 mx-auto sm:w-auto" ref={dropdownRef}>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 px-3 py-2 sm:py-1.5 text-xs font-mono font-medium uppercase tracking-[0.04em] text-text-main transition-colors hover:text-primary focus:outline-none bg-surface rounded-md border border-border cursor-pointer"
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <span>{language}</span>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                >
                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
            </button>

            {/* Desktop Dropdown */}
            <AnimatePresence>
                {isOpen && !isMobile && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute bottom-full right-0 mb-2 w-32 origin-bottom-right rounded-md bg-background shadow-2xl ring-1 ring-white/10 focus:outline-none z-[100] overflow-hidden border border-border"
                    >
                        <div className="py-1">
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => handleSelect(lang.code)}
                                    className={`block w-full px-4 py-2 text-left text-xs font-mono font-medium uppercase tracking-[0.04em] transition-colors hover:bg-surface-hover cursor-pointer ${language === lang.code ? 'text-primary' : 'text-text-main'
                                        }`}
                                >
                                    {lang.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Bottom Drawer */}
            <AnimatePresence>
                {isOpen && isMobile && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-end justify-center bg-scrim backdrop-blur-[2px]"
                        onClick={() => setIsOpen(false)}
                    >
                        {/* Drawer Content */}
                        <motion.div
                            drag="y"
                            dragConstraints={{ top: 0, bottom: 0 }}
                            dragElastic={{ top: 0, bottom: 0.8 }}
                            onDragEnd={(_, info) => {
                                if (info.offset.y > 100 || info.velocity.y > 500) {
                                    setIsOpen(false);
                                }
                            }}
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300, mass: 0.8 }}
                            className="relative w-full rounded-t-3xl bg-background p-6 shadow-2xl pb-12 overflow-hidden border-t border-border"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Drawer Handle */}
                            <div className="mx-auto mb-6 h-1.5 w-12 rounded-full bg-border active:bg-text-muted transition-colors" />

                            <h3 className="mb-6 text-center text-xs font-mono font-medium uppercase tracking-[0.04em] text-text-muted">
                                Select Language
                            </h3>

                            <div className="grid gap-3">
                                {languages.map((lang) => (
                                    <button
                                        key={lang.code}
                                        onClick={() => handleSelect(lang.code)}
                                        className={`flex w-full items-center justify-between rounded-2xl px-5 py-5 text-sm font-mono font-medium uppercase tracking-[0.04em] transition-colors active:bg-surface-hover border ${language === lang.code
                                            ? 'bg-primary/10 text-primary border-primary/30'
                                            : 'text-secondary bg-surface border-transparent'
                                            }`}
                                    >
                                        <span>{lang.label}</span>
                                        {language === lang.code && (
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6">
                                                <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                    </button>
                                ))}

                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="mt-4 w-full rounded-xl px-4 py-4 text-xs font-mono font-medium uppercase tracking-[0.04em] text-text-muted transition-colors active:text-text-main"
                                >
                                    Cancel
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default LanguageSwitcher;
