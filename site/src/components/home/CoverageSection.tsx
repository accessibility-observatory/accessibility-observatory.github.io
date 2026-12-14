import { useSite } from '@/context/SiteContext';

export function CoverageSection() {
  const { ui, data } = useSite();
  const cats = data.meta.categories.slice(0, 9);
  const steps = data.meta.audit_steps;
  const cells = data.coverage_matrix.cells;
  const lv = (n: string) =>
    n === 'couvre' ? ui.levelCovers : n === 'partiel' ? ui.levelPartial : ui.levelNone;
  return (
    <section id="coverage" className="page-section" tabIndex={-1}>
      <h2 className="section-heading">{ui.coverageTitle}</h2>
      <p className="prose">{ui.coverageJust}</p>
      <p>{ui.coverageLegend}</p>
      <div className="content-section data-table-wrap">
        <table className="data stack matrix">
          <caption>{ui.coverageTitle}</caption>
          <thead>
            <tr>
              <th scope="col">{ui.categoryCol}</th>
              {steps.map((s) => (
                <th key={s.code} scope="col">
                  {s.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cats.map((cat) => (
              <tr key={cat}>
                <th scope="row">{cat}</th>
                {steps.map((s) => {
                  const cell = cells[cat]?.[s.code];
                  const n = cell?.niveau || 'non';
                  return (
                    <td key={s.code} className={`cov-${n} cov-lv-${n}`}>
                      <span className="cov-label">{lv(n)}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}