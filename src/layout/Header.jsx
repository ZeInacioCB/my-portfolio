import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

function Header() {
    const { t } = useLanguage();
    const [activeSection, setActiveSection] = useState('about');

    const navItems = [
        { name: t.nav.about, href: '#about', id: 'about' },
        { name: t.nav.experience, href: '#experience', id: 'experience' },
        { name: t.nav.projects, href: '#projects', id: 'projects' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['about', 'experience', 'projects'];
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const height = element.offsetHeight;

                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const renderSocialIcon = (id) => {
        switch (id) {
            case 'github':
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="h-6 w-6" aria-hidden="true">
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
                    </svg>
                );
            case 'linkedin':
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
                        <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.25 6.5 1.75 1.75 0 016.5 8.25zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.4 1.04 3.4 4v5.1z"></path>
                    </svg>
                );
            case 'instagram':
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
                    </svg>
                );
            case 'email':
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
                        <path d="M3.5 4h17A1.5 1.5 0 0122 5.5v.38l-10 6.25L2 5.88V5.5A1.5 1.5 0 013.5 4zM2 8.24V18.5A1.5 1.5 0 003.5 20h17a1.5 1.5 0 001.5-1.5V8.24l-9.47 5.92a1 1 0 01-1.06 0z" />
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
            <div>
                <h1 className="display-name text-5xl leading-none text-secondary sm:text-[56px]">
                    <a href="/">{t.header.name}<span className="text-accent-2" aria-hidden="true">.</span></a>
                </h1>

                <h2 className="mt-4 text-lg font-medium tracking-tight text-primary sm:text-xl">
                    {t.header.title}
                </h2>

                <p className="mt-4 max-w-xs leading-normal">
                    {t.header.description}
                </p>

                <nav className="nav hidden lg:block" aria-label="In-page jump links">
                    <ul className="mt-16 w-max">
                        {navItems.map((item) => {
                            const isActive = activeSection === item.id;
                            return (
                                <li key={item.id}>
                                    <a className="group flex items-center py-3" href={item.href}>
                                        <span className={`nav-indicator mr-4 h-px transition-all motion-reduce:transition-none ${isActive
                                            ? 'w-16 bg-primary'
                                            : 'w-8 bg-text-muted group-hover:w-16 group-hover:bg-secondary group-focus-visible:w-16 group-focus-visible:bg-secondary'
                                            }`}></span>
                                        <span className={`nav-text font-mono text-xs font-medium tracking-[0.02em] transition-colors ${isActive
                                            ? 'text-secondary'
                                            : 'text-text-muted group-hover:text-secondary group-focus-visible:text-secondary'
                                            }`}>
                                            {item.name}
                                        </span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>

            <ul className="ml-1 mt-8 flex items-center" aria-label="Social media">
                {t.header.socials.map((social) => (
                    <li key={social.id} className="mr-5 text-xs">
                        <a
                            className="block transition-colors hover:text-primary focus-visible:text-primary"
                            href={social.url}
                            {...(social.url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
                        >
                            <span className="sr-only">{social.id}</span>
                            {renderSocialIcon(social.id)}
                        </a>
                    </li>
                ))}
            </ul>
        </header>
    );
}

export default Header;