import { useEffect, useRef } from 'react';

const SECTIONS = ['about', 'experience', 'projects'];

/**
 * Reading spine: a 1px rail along the left edge of the content column.
 * The primary fill always ends at the vertical middle of the viewport (the
 * "reading head"), and each section gets a marker that lights up once reached.
 * Desktop only; decorative (aria-hidden). Updates via CSS vars, no re-renders.
 */
function ScrollSpine() {
    const rootRef = useRef(null);

    useEffect(() => {
        const root = rootRef.current;
        const main = root?.parentElement;
        if (!root || !main) return;

        const markers = SECTIONS.map((id) => ({
            el: document.getElementById(id),
            dot: root.querySelector(`[data-spine-marker="${id}"]`),
        })).filter((m) => m.el && m.dot);

        let frame = 0;

        const endDot = root.querySelector('[data-spine-marker="end"]');

        const update = () => {
            frame = 0;
            const vh = window.innerHeight;
            const railTop = root.getBoundingClientRect().top;
            const height = root.offsetHeight; // rail ends at the bottom of the footer

            // Reading point sits at mid-viewport, then slides to the bottom edge over the last
            // half-viewport of scroll, so the fill always completes when the page bottoms out.
            const maxScroll = document.documentElement.scrollHeight - vh;
            const tail = Math.min(Math.max((window.scrollY - (maxScroll - vh / 2)) / (vh / 2), 0), 1);
            const readPoint = vh / 2 + (vh / 2) * tail;

            const reachedEnd = tail >= 1 || readPoint - railTop >= height;
            const head = reachedEnd ? height : Math.min(Math.max(readPoint - railTop, 0), height);
            root.style.setProperty('--spine-fill', `${head}px`);
            root.dataset.complete = reachedEnd ? 'true' : 'false';
            if (endDot) endDot.dataset.active = reachedEnd ? 'true' : 'false';

            const mainTop = railTop;

            for (const { el, dot } of markers) {
                const top = el.getBoundingClientRect().top - mainTop;
                dot.style.top = `${top}px`;
                dot.dataset.active = head >= top ? 'true' : 'false';
            }
        };

        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        const ro = new ResizeObserver(schedule);
        ro.observe(main);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            ro.disconnect();
        };
    }, []);

    return (
        <div ref={rootRef} className="scroll-spine" aria-hidden="true">
            <span className="scroll-spine__track">
                <span className="scroll-spine__fill" />
            </span>
            {SECTIONS.map((id) => (
                <span key={id} className="scroll-spine__marker" data-spine-marker={id} />
            ))}
            <span className="scroll-spine__marker scroll-spine__marker--end" data-spine-marker="end" />
        </div>
    );
}

export default ScrollSpine;
