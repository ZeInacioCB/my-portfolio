import { useEffect, useState } from 'react';

// TEST TOOL: Ardósia (:root) is the final theme. Floresta stays in index.css for future tests.
// Hidden by default, in dev and production alike; open any page with ?palette=floresta
// (or ?palette=ardosia) to show the panel and switch presets on the real content.

const PRESETS = [
    { id: 'ardosia', label: 'Ardósia' }, // final theme (:root)
    { id: 'floresta', label: 'Floresta · teste' },
];

function PaletteSwitcher() {
    const initial = new URLSearchParams(window.location.search).get('palette');
    const enabled = initial !== null;
    const [palette, setPalette] = useState(PRESETS.some((p) => p.id === initial) ? initial : 'ardosia');
    const [open, setOpen] = useState(true);

    useEffect(() => {
        if (!enabled) return;
        const root = document.documentElement;
        if (palette === 'ardosia') delete root.dataset.palette;
        else root.dataset.palette = palette;

        const params = new URLSearchParams(window.location.search);
        params.set('palette', palette);
        params.delete('theme');
        window.history.replaceState(null, '', `${window.location.pathname}?${params}${window.location.hash}`);
    }, [enabled, palette]);

    if (!enabled) return null;

    const btn = 'rounded px-2.5 py-1.5 text-left font-mono text-xs transition-colors cursor-pointer';

    return (
        <div className="fixed bottom-4 left-4 z-[200] rounded-md border border-border bg-background/90 p-2 shadow-2xl backdrop-blur">
            <button onClick={() => setOpen(!open)} className={`${btn} w-full text-text-muted hover:text-secondary`}>
                {open ? '— preview' : '+ preview'}
            </button>
            {open && (
                <div className="mt-1 flex flex-col gap-0.5">
                    {PRESETS.map((p) => (
                        <button
                            key={p.id}
                            onClick={() => setPalette(p.id)}
                            className={`${btn} ${palette === p.id ? 'bg-surface-hover text-primary' : 'text-text-main hover:text-secondary'}`}
                        >
                            <span className="flex items-center justify-between gap-3">
                                {p.label}
                                {palette === p.id && (
                                    <span className="flex gap-1" aria-hidden="true">
                                        <span className="h-2.5 w-2.5 rounded-full border border-border bg-background"></span>
                                        <span className="h-2.5 w-2.5 rounded-full bg-primary"></span>
                                        <span className="h-2.5 w-2.5 rounded-full bg-accent-2"></span>
                                    </span>
                                )}
                            </span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default PaletteSwitcher;
