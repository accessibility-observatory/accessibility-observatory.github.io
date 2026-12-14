import { Link } from 'react-router-dom';
import { CategoryHomeCard } from '@/components/CategoryHomeCard';
import { StudyHero } from '@/components/StudyHero';
import { useSite } from '@/context/SiteContext';
import { uiFormat } from '@/i18n/loadUi';
import { STANDARDS_CATEGORY_INDEX } from '@/lib/categoryVisual';
import { slugForCategoryIndex } from '@/lib/categorySlugs';

export function BenchmarkPage() {
  const { locale, ui, data } = useSite();
  const base = `/${locale}`;
  const m = data.meta;
  const webaim = m.enquete_webaim3 as { automatisable_50_plus?: number };
  const autoPct = webaim.automatisable_50_plus;
  const autoPctLabel =
    typeof autoPct === 'number'
      ? new Intl.NumberFormat(locale === 'pt' ? 'pt-PT' : locale, {
          maximumFractionDigits: 1,
        }).format(autoPct)
      : null;
  const toolCategoryCount = m.categories.length - 1;
  const heroLeads = [ui.homeLead];
  if (autoPctLabel != null) {
    heroLeads.push(uiFormat(ui.homeLeadWebaim, { pct: autoPctLabel }));
  }
  const homeCategories = m.categories
    .map((name, i) => ({ name, i }))
    .filter(({ i }) => i !== STANDARDS_CATEGORY_INDEX);

  return (
    <>
      <StudyHero
        id="overview"
        eyebrow={ui.benchmarkHeroEyebrow}
        title={m.title}
        leads={heroLeads}
      />
      <section className="stat-strip" aria-label={ui.facts}>
        <div className="stat">
          <strong>{m.tools_published}</strong>
          {ui.statsToolsPublished}
        </div>
        <div className="stat">
          <strong>{m.categories.length}</strong>
          {ui.statsCategoriesCount}
        </div>
        <div className="stat">
          <strong>{m.audit_steps.length}</strong>
          {uiFormat(ui.statsStepsMatrix, { n: toolCategoryCount })}
        </div>
        <div className="stat">
          <strong>{m.updated}</strong>
          {ui.statsLastCheck}
        </div>
      </section>
      <section className="content-section page-section">
        <p className="prose">{ui.overall}</p>
      </section>

      <section id="categories" className="page-section" tabIndex={-1}>
        <h2 className="section-heading">{ui.categoriesTitle}</h2>
        <div className="card-grid">
          {homeCategories.map(({ name, i }) => (
            <CategoryHomeCard
              key={name}
              to={`${base}/categories/${slugForCategoryIndex(i)}/`}
              title={name}
              count={m.category_counts[name] ?? 0}
              index={i}
            />
          ))}
        </div>
      </section>

      <section className="page-section content-section" aria-labelledby="benchmark-method-link">
        <h2 id="benchmark-method-link" className="visually-hidden">
          {ui.methodTitle}
        </h2>
        <p className="prose">
          <Link to={`${base}/method/`}>{ui.methodTitle}</Link>
        </p>
      </section>
    </>
  );
}