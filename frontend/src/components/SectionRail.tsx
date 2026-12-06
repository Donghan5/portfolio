import { useEffect, useState } from 'react';
import { useLocale } from '../i18n/context';
import { homeSections, type SectionId } from './sections';

const ids: SectionId[] = ['top', ...homeSections.map((s) => s.id)];

// Fixed index of home sections (00–06). Only on wide screens, where it fits beside the content.
export default function SectionRail() {
  const { t } = useLocale();
  const [active, setActive] = useState('top');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label={t.sections.rail}
      className="fixed top-1/2 left-5 hidden -translate-y-1/2 rounded-md border border-line bg-bg/90 px-2.5 py-3 font-mono text-[11px] min-[1400px]:block"
    >
      <p aria-hidden="true" className="m-0 mb-2 text-muted">
        FD
      </p>
      <ol className="m-0 list-none space-y-1 p-0">
        {ids.map((id, i) => {
          const current = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={current ? 'location' : undefined}
                className={`flex items-center gap-1.5 no-underline ${current ? 'text-accent' : 'text-muted'}`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-px ${current ? 'w-3 bg-accent' : 'w-1.5 bg-line-strong'}`}
                />
                {String(i).padStart(2, '0')}
                <span className="sr-only"> {t.sections.names[id]}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
