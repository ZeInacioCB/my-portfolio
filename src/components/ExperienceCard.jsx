import CardTechChips from './CardTechChips';

function ExperienceCard({ exp }) {
    return (
        <li className="mb-12">
            <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-card-hover lg:group-hover:shadow-[inset_0_1px_0_0_var(--accent-2)] lg:group-hover:drop-shadow-lg"></div>
                <header className="z-10 mb-2 mt-1 font-mono text-xs font-medium tracking-[0.02em] text-text-muted sm:col-span-2" aria-label={exp.dates}>
                    {exp.dates}
                </header>
                <div className="z-10 sm:col-span-6">
                    <h3 className="font-medium leading-snug text-secondary">
                        <div>
                            {exp.link ? (
                                <a
                                    className="inline-flex items-baseline font-medium leading-tight text-secondary transition-colors hover:text-primary focus-visible:text-primary lg:group-hover:text-primary group/link text-base"
                                    href={exp.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${exp.title} at ${exp.company}`}
                                >
                                    <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 md:-inset-y-6 lg:block"></span>
                                    <span>{exp.title} · {exp.company}</span>
                                </a>
                            ) : (
                                <span className="text-base leading-tight text-secondary transition-colors lg:group-hover:text-primary">{exp.title} · {exp.company}</span>
                            )}
                        </div>
                    </h3>
                    <p className="mt-2 text-sm leading-normal text-text-main">
                        {exp.description}
                    </p>
                    {exp.achievements && exp.achievements.length > 0 && (
                        <ul className="mt-2 list-disc pl-4 text-sm text-text-main">
                            {exp.achievements.map((achievement, idx) => (
                                <li key={idx} className="mt-1">{achievement}</li>
                            ))}
                        </ul>
                    )}
                    <CardTechChips tech={exp.tech} />
                </div>
            </div>
        </li>
    );
}

export default ExperienceCard;
