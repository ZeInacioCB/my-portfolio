import CardTechChips from './CardTechChips';

// Case-study card. `meta` (client type · role · year) and `outcome` (a real, measured result)
// are optional and only render when present: never fill them with invented numbers.
function ProjectCard({ project }) {
    return (
        <li className="mb-12">
            <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-card-hover lg:group-hover:shadow-[inset_0_1px_0_0_var(--accent-2)] lg:group-hover:drop-shadow-lg"></div>
                <div className="z-10 sm:order-2 sm:col-span-6">
                    {project.meta && (
                        <p className="mb-1 font-mono text-xs leading-5 text-text-muted">
                            {project.meta}
                        </p>
                    )}
                    <h3 className="font-medium leading-snug text-secondary">
                        <div>
                            <a
                                className="inline-flex items-baseline font-medium leading-tight text-secondary transition-colors hover:text-primary focus-visible:text-primary lg:group-hover:text-primary group/link text-base"
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={project.title}
                            >
                                <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 md:-inset-y-6 lg:block"></span>
                                <span>{project.title}</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
                                    aria-hidden="true"
                                >
                                    <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                                </svg>
                            </a>
                        </div>
                    </h3>
                    <p className="mt-2 text-sm leading-normal text-text-main">
                        {project.description}
                    </p>
                    {project.outcome && (
                        <p className="mt-3 inline-flex items-center gap-2 font-mono text-xs font-medium leading-5 text-primary">
                            <span aria-hidden="true" className="h-px w-4 bg-primary"></span>
                            {project.outcome}
                        </p>
                    )}
                    <CardTechChips tech={project.tech} />
                </div>
                <img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    width="200"
                    height="120"
                    className="aspect-[5/3] w-full rounded border border-border transition group-hover:border-accent-2 object-cover object-top sm:order-1 sm:col-span-2 sm:translate-y-1"
                />
            </div>
        </li>
    );
}

export default ProjectCard;
