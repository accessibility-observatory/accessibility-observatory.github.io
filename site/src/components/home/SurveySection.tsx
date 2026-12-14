import { useSite } from '@/context/SiteContext';

export function SurveySection() {
  const { ui, data } = useSite();
  const e = data.meta.enquete_webaim3 as {
    titre?: string;
    source?: string;
    date?: string;
    n?: number;
    limites?: string;
    outils_usage?: [string, number][];
  };
  return (
    <section id="survey" className="page-section" tabIndex={-1}>
      <h2 className="section-heading">{ui.surveyTitle}</h2>
      <p>
        <a href={e.source}>{e.titre}</a> ({e.date}, {e.n} responses). {e.limites}
      </p>
      <h3>{ui.tool}</h3>
      <div className="content-section data-table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th scope="col">{ui.tool}</th>
              <th scope="col">{ui.shareRespondents}</th>
            </tr>
          </thead>
          <tbody>
            {(e.outils_usage || []).map(([name, pct]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{pct}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}