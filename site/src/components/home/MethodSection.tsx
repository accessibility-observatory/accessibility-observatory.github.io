import { useSite } from '@/context/SiteContext';
import { uiFormat } from '@/i18n/loadUi';

export function MethodSection({ showTitle = true }: { showTitle?: boolean }) {
  const { ui, data } = useSite();
  const includdyAdded =
    typeof data.meta.includdy === 'object' &&
    data.meta.includdy !== null &&
    'ajoutes' in data.meta.includdy
      ? Number((data.meta.includdy as { ajoutes: number }).ajoutes)
      : null;
  return (
    <section id="method" className="page-section" tabIndex={-1} aria-labelledby={showTitle ? 'method-heading' : undefined}>
      {showTitle ? (
        <h2 id="method-heading" className="section-heading">
          {ui.methodTitle}
        </h2>
      ) : null}
      <div className="content-section">
        <ol className="prose">
          {data.meta.method.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <p>
          <span className="label label--facts">{ui.facts}</span> {ui.factsp}
        </p>
        {includdyAdded != null ? (
          <p className="prose">
            <span className="label label--facts">{ui.facts}</span>{' '}
            {uiFormat(ui.methodIncluddyNote, { n: includdyAdded })}
          </p>
        ) : null}
        <p>
          <span className="label label--analysis">{ui.analysis}</span> {ui.anap}
        </p>
      </div>
    </section>
  );
}