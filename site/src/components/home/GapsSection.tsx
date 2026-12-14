import { ExternalLink } from '@/components/ExternalLink';
import { useSite } from '@/context/SiteContext';

export function GapsSection() {
  const { ui, data } = useSite();
  return (
    <section id="gaps" className="page-section" tabIndex={-1}>
      <h2 className="section-heading">{ui.gapsTitle}</h2>
      <p className="prose">{ui.gapsIntro}</p>
      <div className="content-section">
        <ul className="prose">
          {data.gaps_synthesis.map((g) => (
            <li key={g.titre}>
              <strong>{g.titre}</strong> ({g.nature})<p>{g.texte}</p>
              {g.sources?.length ? (
                <p>
                  {ui.sources}{' '}
                  {g.sources.map((s, i) => (
                    <span key={s}>
                      {i > 0 ? '; ' : ''}
                      {s.startsWith('http') ? <ExternalLink href={s}>{s}</ExternalLink> : s}
                    </span>
                  ))}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}