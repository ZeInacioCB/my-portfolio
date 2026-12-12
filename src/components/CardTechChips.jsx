function CardTechChips({ tech }) {
    if (!tech || tech.length === 0) return null;

    return (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {tech.map((skill) => (
                <li key={skill}>
                    <span className="flex items-center rounded border border-primary/25 bg-primary/5 px-2 py-0.5 font-mono text-xs leading-5 text-primary transition-colors group-hover:border-primary/50">
                        {skill}
                    </span>
                </li>
            ))}
        </ul>
    );
}

export default CardTechChips;
