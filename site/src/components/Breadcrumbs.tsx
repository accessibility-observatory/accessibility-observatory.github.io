import { Link } from 'react-router-dom';
import { useSite } from '@/context/SiteContext';

type Crumb = { label: string; to?: string };

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const { locale, ui } = useSite();
  const home = `/${locale}/benchmark/`;
  const items = [{ label: ui.breadcrumbHome, to: home }, ...trail];
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.label}-${i}`}>
              {last || !c.to ? (
                <span aria-current={last ? 'page' : undefined}>{c.label}</span>
              ) : (
                <Link to={c.to}>{c.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}