import { useLanguage } from '../context/LanguageContext';

const ResumeButton = () => {
    const { t } = useLanguage();

    return (
        <a
            className="inline-flex items-center font-medium leading-tight text-secondary hover:text-primary focus-visible:text-primary active:text-primary transition-colors group/link text-base"
            href={t.resumeUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={t.viewResume}
        >
            {t.viewResume}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 group-active/link:-translate-y-1 group-active/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px"
                aria-hidden="true"
            >
                <path
                    fillRule="evenodd"
                    d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                    clipRule="evenodd"
                />
            </svg>
        </a>
    );
};

export default ResumeButton;
