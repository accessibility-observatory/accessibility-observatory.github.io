import { useLocation } from 'react-router-dom';
import { useSite } from '@/context/SiteContext';

const SECTIONS = [
  { hash: 'method', labelKey: 'navMethod' as const },
  { hash: 'coverage', labelKey: 'navCoverage' as const },
  { hash: 'gaps', labelKey: 'navGaps' as const },
  { hash: 'survey', labelKey: 'navSurvey' as const },
  { hash: 'comparisons', labelKey: 'navComparisons' as const },
];

export function MethodSourcesSectionNav() {
  const { ui } = useSite();
  const { hash } = useLocation();
  const currentHash = hash;

  return (
    <nav className="section-nav" aria-label={ui.contents}>
      <div className="section-nav__inner shell-inner">
        {SECTIONS.map(({ hash, labelKey }) => {
          const href = `#${hash}`;
          const label = ui[labelKey];
          const active = currentHash || '#method';
          const current = active === href;
          return (
            <a key={hash} href={href} aria-current={current ? 'location' : undefined}>
              {label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}