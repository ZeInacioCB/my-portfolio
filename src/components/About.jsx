import { useLanguage } from '../context/LanguageContext';

function About() {
    const { t } = useLanguage();

    return (
        <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24" aria-label="About me">
            <div className="sticky top-0 z-20 -mx-6 mb-0 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:mb-4 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="font-mono text-sm font-medium text-secondary lg:sr-only">
                    {t.nav.about}
                </h2>
            </div>
            <div>
                {/* Above the fold: rendered immediately (no ScrollReveal) so the first screen is never faded */}
                {t.about.paragraphs.map((paragraph, index) => (
                    <p
                        key={index}
                        className="mb-4 text-text-main"
                        dangerouslySetInnerHTML={{ __html: paragraph }}
                    />
                ))}
            </div>
        </section>
    );
}

export default About;
