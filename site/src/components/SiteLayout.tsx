import { Link, Outlet, useLocation } from 'react-router-dom';
import { LangMenu } from './LangMenu';
import { ThemeMenu } from './ThemeMenu';
import { useSite } from '@/context/SiteContext';
import { STANDARDS_CATEGORY_INDEX } from '@/lib/categoryVisual';
import { CATEGORY_SLUGS } from '@/lib/categorySlugs';

export function SiteLayout() {
  const { locale, ui, data } = useSite();
  const loc = useLocation();
  const base = `/${locale}`;
  const path = loc.pathname;
  const benchmarkPath = `${base}/benchmark/`;
  const isLanding = path === `${base}/` || path === base;
  const isBenchmarkHome = path === benchmarkPath || path === `${base}/benchmark`;
  const standardsName = data.meta.categories[STANDARDS_CATEGORY_INDEX] ?? ui.navCategories;
  const standardsSlug = CATEGORY_SLUGS[STANDARDS_CATEGORY_INDEX];
  const isStandardsRoute = path.includes(`/categories/${standardsSlug}`);
  const isTimelineHome = isStandardsRoute;
  const isStudyHeroPage = isLanding || isBenchmarkHome || isTimelineHome;
  const isBenchmarkNav =
    !isLanding &&
    !isStandardsRoute &&
    (path.includes('/benchmark') ||
      path.includes('/method') ||
      (path.includes('/categories/') && !isStandardsRoute));

  return (
    <>
      <a className="skip" href="#main">
        {ui.skip}
      </a>
      <header className={`site-header${isStudyHeroPage ? ' site-header--home' : ''}`}>
        <div className="header-inner">
          <Link className="brand" to={`${base}/`}>
            {ui.siteBrand}
          </Link>
          <nav className="nav-primary" aria-label="Primary">
            <Link to={benchmarkPath} aria-current={isBenchmarkNav ? 'page' : undefined}>
              {ui.navBenchmark}
            </Link>
            <Link
              to={`${base}/categories/${standardsSlug}/`}
              aria-current={isStandardsRoute ? 'page' : undefined}
            >
              {standardsName}
            </Link>
          </nav>
          <div className="header-actions">
            <LangMenu />
            <ThemeMenu />
          </div>
        </div>
      </header>
      <div className={`shell${isStudyHeroPage ? ' shell--home' : ''}`}>
        <main
          id="main"
          className={
            isStudyHeroPage
              ? `page-home${isLanding ? ' page-landing' : ''}${isTimelineHome ? ' page-timeline' : ''}`
              : undefined
          }
        >
          <Outlet />
        </main>
      </div>
      <footer className="site-footer site-footer--bleed">
        <div className="site-footer__inner">
          <p>{ui.footerA11y}</p>
          <p>
            {ui.footerData}{' '}
            <a href={`${import.meta.env.BASE_URL}data/benchmark.${locale === 'pt' ? 'pt' : locale}.json`}>
              benchmark.{locale === 'pt' ? 'pt' : locale}.json
            </a>
            {' · '}
            <a href={`${import.meta.env.BASE_URL}data/timeline.${locale === 'pt' ? 'pt' : locale}.json`}>
              timeline.{locale === 'pt' ? 'pt' : locale}.json
            </a>
          </p>
          <p>{ui.footerLicence}</p>
        </div>
      </footer>
    </>
  );
}