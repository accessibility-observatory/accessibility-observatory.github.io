import { ExternalLink } from '@/components/ExternalLink';
import { useSite } from '@/context/SiteContext';

export function ComparisonsSection() {
  const { ui, data } = useSite();
  const list = data.meta.autres_comparatifs || [];
  return (
    <section id="comparisons" className="page-section" tabIndex={-1}>
      <h2 className="section-heading">{ui.comparisonsTitle}</h2>
      <p>{ui.comparisonsIntro}</p>
      <div className="content-section">
        <ul>
          {list.map((c) => {
            const titre = (c as { nom?: string; titre?: string }).nom || (c as { titre?: string }).titre || '';
            const ligne = (c as { ligne?: string; note?: string }).ligne || (c as { note?: string }).note;
            return (
              <li key={c.url || titre}>
                <strong>{titre}</strong>
                {c.url && (
                  <>
                    {' '}
                    — <ExternalLink href={c.url}>{c.url}</ExternalLink>
                  </>
                )}
                {ligne && <p>{ligne}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}