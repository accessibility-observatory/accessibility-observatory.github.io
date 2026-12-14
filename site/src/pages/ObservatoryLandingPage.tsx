import { Link } from 'react-router-dom';
import { StudyHero } from '@/components/StudyHero';
import { useSite } from '@/context/SiteContext';
import { CATEGORY_SLUGS, slugForCategoryIndex } from '@/lib/categorySlugs';
import { STANDARDS_CATEGORY_INDEX } from '@/lib/categoryVisual';

export function ObservatoryLandingPage() {
  const { locale, ui, data } = useSite();
  const base = `/${locale}`;
  const standardsSlug = CATEGORY_SLUGS[STANDARDS_CATEGORY_INDEX];
  const m = data.meta;
  const benchmarkCategories = m.categories
    .map((name, i) => ({ name, i }))
    .filter(({ i }) => i !== STANDARDS_CATEGORY_INDEX);

  return (
    <>
      <StudyHero
        id="observatory"
        eyebrow={ui.projectHeroEyebrow}
        title={ui.siteBrand}
        leads={[ui.projectHeroLead]}
      />

      <section className="page-section" aria-labelledby="observatory-studies">
        <h2 id="observatory-studies" className="section-heading">
          {ui.landingStudiesHeading}
        </h2>
        <div className="landing-study-grid">
          <article className="card card--landing-study card--landing-study--benchmark">
            <Link className="card--landing-study__main" to={`${base}/benchmark/`}>
              <h3>{ui.navBenchmark}</h3>
              <p className="prose">{ui.landingBenchmarkLead}</p>
            </Link>
            <div className="landing-category-glimpse">
              <p className="landing-category-glimpse__label">{ui.landingCategoriesGlimpse}</p>
              <ul className="landing-category-glimpse__list">
                {benchmarkCategories.map(({ name, i }) => (
                  <li key={name}>
                    <Link to={`${base}/categories/${slugForCategoryIndex(i)}/`}>{name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
          <Link
            className="card card--landing-study card--landing-study--timeline"
            to={`${base}/categories/${standardsSlug}/`}
          >
            <h3>{ui.stlSectionTitle}</h3>
            <p className="prose">{ui.landingTimelineLead}</p>
          </Link>
        </div>
      </section>
    </>
  );
}