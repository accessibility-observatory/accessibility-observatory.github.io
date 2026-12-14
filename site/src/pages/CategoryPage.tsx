import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CategoryToolFilters } from '@/components/CategoryToolFilters';
import { StandardsTimeline } from '@/components/standards/StandardsTimeline';
import { StudyHero } from '@/components/StudyHero';
import { ToolCard } from '@/components/ToolCard';
import { useSite } from '@/context/SiteContext';
import { indexForSlug, slugForCategoryIndex } from '@/lib/categorySlugs';
import { STANDARDS_CATEGORY_INDEX } from '@/lib/categoryVisual';
import { uiFormat } from '@/i18n/loadUi';
import { ExternalLink } from '@/components/ExternalLink';
import {
  applyCategoryToolFilters,
  emptyCategoryFilters,
  type CategoryToolFilters as CategoryFilters,
} from '@/lib/categoryToolFilters';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { ui, data } = useSite();
  const idx = indexForSlug(slug || '');
  const [filters, setFilters] = useState<CategoryFilters>(emptyCategoryFilters);
  const catName = idx >= 0 ? data.meta.categories[idx] : '';
  const tools = useMemo(
    () => (idx >= 0 ? data.tools.filter((t) => t.category === catName) : []),
    [catName, data.tools, idx],
  );
  const shown = useMemo(() => applyCategoryToolFilters(tools, filters), [tools, filters]);

  if (idx < 0) return <p>Not found</p>;
  const ca = data.category_analysis[catName];
  const isStandardsTimeline =
    idx === STANDARDS_CATEGORY_INDEX && slug === slugForCategoryIndex(STANDARDS_CATEGORY_INDEX);

  if (isStandardsTimeline) {
    return (
      <>
        <StudyHero
          id="timeline"
          eyebrow={ui.timelineHeroEyebrow}
          title={ui.stlSectionTitle}
          leads={[ui.timelineHeroLead]}
        />
        <StandardsTimeline categoryName={catName} />
        {ca?.sources?.length ? (
          <p className="page-section">
            {ui.sources}{' '}
            {ca.sources.map((s) =>
              s.startsWith('http') ? (
                <ExternalLink key={s} href={s}>
                  {s}
                </ExternalLink>
              ) : (
                s
              ),
            )}
          </p>
        ) : null}
      </>
    );
  }

  return (
    <>
      <Breadcrumbs trail={[{ label: ui.breadcrumbCategories }, { label: catName }]} />
      <h1>{catName}</h1>
      {ca?.quoi && <p className="lead">{ca.quoi}</p>}
      {ca?.forces?.length ? (
        <>
          <h2>{ui.forces}</h2>
          <ul>{ca.forces.map((x) => <li key={x}>{x}</li>)}</ul>
        </>
      ) : null}
      {ca?.limites?.length ? (
        <>
          <h2>{ui.limits}</h2>
          <ul>{ca.limites.map((x) => <li key={x}>{x}</li>)}</ul>
        </>
      ) : null}
      {ca?.utilisateurs && (
        <p>
          <strong>{ui.who}</strong> {ca.utilisateurs}
        </p>
      )}

      <CategoryToolFilters tools={tools} filters={filters} onFiltersChange={setFilters} />

      <h2>{uiFormat(ui.publishedCount, { n: shown.length })}</h2>
      {shown.length === 0 ? (
        <p>{ui.filterNoMatches}</p>
      ) : (
        <div className="card-grid">
          {shown.map((t) => (
            <ToolCard key={t.id} tool={t} />
          ))}
        </div>
      )}
      {ca?.sources?.length ? (
        <p>
          {ui.sources}{' '}
          {ca.sources.map((s) =>
            s.startsWith('http') ? (
              <ExternalLink key={s} href={s}>
                {s}
              </ExternalLink>
            ) : (
              s
            ),
          )}
        </p>
      ) : null}
    </>
  );
}