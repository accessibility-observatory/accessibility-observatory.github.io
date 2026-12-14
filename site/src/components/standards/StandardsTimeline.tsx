import { useId, useMemo, useState } from 'react';
import { ExternalLink } from '@/components/ExternalLink';
import { useSite } from '@/context/SiteContext';
import { STANDARDS_CATEGORY_INDEX } from '@/lib/categoryVisual';
import {
  getStandardsTimelineBundle,
  resolveTimelineEvents,
} from '@/lib/standardsTimeline';
import type { RegionalFocus, TimelineEvent, TimelineRegion } from '@/lib/standardsTimeline/types';

type TabId = 'global' | 'fr' | 'us' | 'br';

type RegionFilter = 'all' | TimelineRegion;
type CategoryFilter = 'all' | 'law' | 'standard';

function markerClass(ev: TimelineEvent): string {
  if (ev.category === 'standard') return 'stl-marker--standard';
  if (ev.region === 'france') return 'stl-marker--law-fr';
  return 'stl-marker--law-intl';
}

function FocusPanel({ focus }: { focus: RegionalFocus }) {
  return (
    <div className="stl-focus">
      <div className="stl-focus__intro card">
        <p className="stl-focus__badge">{focus.badge}</p>
        <h2 className="stl-focus__title">{focus.title}</h2>
        <p className="stl-focus__lead">{focus.description}</p>
        {focus.highlights?.length ? (
          <ul className="stl-focus__highlights">
            {focus.highlights.map((h) => (
              <li key={h.label} className="card stl-focus__highlight">
                <span className="stl-focus__highlight-value">{h.value}</span>
                <span className="stl-focus__highlight-label">{h.label}</span>
                <p>{h.detail}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <h3>{focus.stepsTitle}</h3>
      <ol className="stl-focus__steps">
        {focus.steps.map((step) => (
          <li key={step.phase} className="card stl-focus__step">
            <div className="stl-focus__step-meta">
              <span>{step.phase}</span>
              <span className="stl-badge stl-badge--muted">{step.law}</span>
            </div>
            <h4>{step.title}</h4>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      {focus.obligations?.length ? (
        <div className="stl-focus__obligations card">
          <h3>{focus.obligationsTitle}</h3>
          <ul>
            {focus.obligations.map((o) => (
              <li key={o.title}>
                <strong>{o.title}</strong>
                <p>{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function StandardsTimeline({ categoryName }: { categoryName: string }) {
  const { locale, ui, data } = useSite();
  const baseId = useId();
  const bundle = getStandardsTimelineBundle(locale);
  const tools = useMemo(
    () => data.tools.filter((t) => t.category === categoryName),
    [data.tools, categoryName],
  );
  const events = useMemo(() => resolveTimelineEvents(bundle, tools), [bundle, tools]);

  const [tab, setTab] = useState<TabId>('global');
  const [region, setRegion] = useState<RegionFilter>('all');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((item) => {
      const matchRegion = region === 'all' || item.region === region;
      const matchCategory = category === 'all' || item.category === category;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.year.includes(q) ||
        item.country.toLowerCase().includes(q);
      return matchRegion && matchCategory && matchSearch;
    });
  }, [events, region, category, search]);

  const tabs: { id: TabId; label: string }[] = [
    { id: 'global', label: ui.stlTabGlobal },
    { id: 'fr', label: ui.stlTabFrance },
    { id: 'us', label: ui.stlTabUs },
    { id: 'br', label: ui.stlTabBrazil },
  ];

  const toggleExpanded = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const catIndex = STANDARDS_CATEGORY_INDEX;
  const catLabel = data.meta.categories[catIndex] ?? categoryName;

  return (
    <section className="stl page-section" aria-labelledby={`${baseId}-timeline`}>
      <h2 id={`${baseId}-timeline`} className="visually-hidden">
        {ui.stlSectionTitle}
      </h2>

      <div className="stl-tabs" role="tablist" aria-label={ui.stlTabsLabel}>
        {tabs.map((t) => {
          const selected = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              className={`stl-tabs__btn${selected ? ' stl-tabs__btn--active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {tabs.map((t) => {
        const selected = tab === t.id;
        return (
          <div
            key={t.id}
            id={`${baseId}-panel-${t.id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${t.id}`}
            hidden={!selected}
            className="stl-panel"
          >
            {t.id === 'global' ? (
              <>
                <TimelineFilters
                  baseId={baseId}
                  ui={ui}
                  region={region}
                  category={category}
                  search={search}
                  onRegion={setRegion}
                  onCategory={setCategory}
                  onSearch={setSearch}
                />
                <ul className="stl-legend" aria-label={ui.stlLegendLabel}>
                  <li>
                    <span className="stl-legend__dot stl-marker--standard" aria-hidden="true" />
                    {ui.stlLegendStandard}
                  </li>
                  <li>
                    <span className="stl-legend__dot stl-marker--law-intl" aria-hidden="true" />
                    {ui.stlLegendLawIntl}
                  </li>
                  <li>
                    <span className="stl-legend__dot stl-marker--law-fr" aria-hidden="true" />
                    {ui.stlLegendLawFr}
                  </li>
                </ul>
                {filtered.length === 0 ? (
                  <p className="stl-empty">{ui.stlEmpty}</p>
                ) : (
                  <ol className="stl-flow">
                    {filtered.map((item) => {
                      const isOpen = expanded.has(item.id);
                      const badgeLaw =
                        item.category === 'law' ? ui.stlBadgeLaw : ui.stlBadgeStandard;
                      return (
                        <li key={item.id} className="stl-event">
                          <div className="stl-event__date">
                            <span className="stl-event__year">{item.year}</span>
                            <span className="stl-event__when">{item.date}</span>
                          </div>
                          <span className={`stl-marker ${markerClass(item)}`} aria-hidden="true">
                            {item.importance === 'critical' ? (
                              <span className="stl-marker__pulse" />
                            ) : null}
                          </span>
                          <article className="card stl-card">
                            <header className="stl-card__head">
                              <h3 className="stl-card__title">
                                {item.sourceUrl ? (
                                  <ExternalLink href={item.sourceUrl}>{item.title}</ExternalLink>
                                ) : (
                                  item.title
                                )}
                              </h3>
                              <TimelineBadges
                                importance={item.importance}
                                majorLabel={ui.stlBadgeMajor}
                                lawLabel={badgeLaw}
                                country={item.country}
                              />
                            </header>
                            <p className="stl-card__summary">{item.summary}</p>
                            {isOpen ? (
                              <div className="stl-card__details">
                                {item.details ? (
                                  <div>
                                    <h4 className="stl-card__detail-label">{ui.stlDetails}</h4>
                                    <p>{item.details}</p>
                                  </div>
                                ) : null}
                                {item.impact ? (
                                  <div>
                                    <h4 className="stl-card__detail-label">{ui.stlImpact}</h4>
                                    <p className="stl-card__impact">{item.impact}</p>
                                  </div>
                                ) : null}
                              </div>
                            ) : null}
                            <button
                              type="button"
                              className="stl-card__toggle"
                              aria-expanded={isOpen}
                              onClick={() => toggleExpanded(item.id)}
                            >
                              {isOpen ? ui.stlCollapse : ui.stlExpand}
                            </button>
                          </article>
                        </li>
                      );
                    })}
                  </ol>
                )}
                <section className="stl-relation card" aria-labelledby={`${baseId}-relation`}>
                  <h2 id={`${baseId}-relation`}>{bundle.standardsRelation.title}</h2>
                  <ul className="stl-relation__grid">
                    {bundle.standardsRelation.cards.map((c) => (
                      <li key={c.letter} className="card stl-relation__card">
                        <span className="stl-relation__letter" aria-hidden="true">
                          {c.letter}
                        </span>
                        <h3>{c.title}</h3>
                        <p className="stl-relation__subtitle">{c.subtitle}</p>
                        <p>{c.text}</p>
                      </li>
                    ))}
                  </ul>
                </section>
                <p className="stl-footnote">
                  {ui.stlBenchmarkNote.replace('{category}', catLabel)}
                </p>
              </>
            ) : null}
            {t.id === 'fr' ? <FocusPanel focus={bundle.focusFr} /> : null}
            {t.id === 'us' ? <FocusPanel focus={bundle.focusUs} /> : null}
            {t.id === 'br' ? <FocusPanel focus={bundle.focusBr} /> : null}
          </div>
        );
      })}
    </section>
  );
}

function TimelineBadges({
  importance,
  majorLabel,
  lawLabel,
  country,
}: {
  importance: TimelineEvent['importance'];
  majorLabel: string;
  lawLabel: string;
  country: string;
}) {
  return (
    <div className="stl-card__badges">
      {importance === 'critical' ? (
        <span className="stl-badge stl-badge--major">{majorLabel}</span>
      ) : null}
      <span className="stl-badge stl-badge--type">{lawLabel}</span>
      <span className="stl-badge stl-badge--muted">{country}</span>
    </div>
  );
}

function TimelineFilters({
  baseId,
  ui,
  region,
  category,
  search,
  onRegion,
  onCategory,
  onSearch,
}: {
  baseId: string;
  ui: Record<string, string>;
  region: RegionFilter;
  category: CategoryFilter;
  search: string;
  onRegion: (v: RegionFilter) => void;
  onCategory: (v: CategoryFilter) => void;
  onSearch: (v: string) => void;
}) {
  return (
    <div className="card stl-filters">
      <h2 className="stl-filters__title">{ui.stlFiltersTitle}</h2>
      <div className="stl-filters__grid">
        <div>
          <label htmlFor={`${baseId}-search`}>{ui.stlFilterSearch}</label>
          <input
            id={`${baseId}-search`}
            type="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={ui.stlFilterSearchPlaceholder}
            autoComplete="off"
          />
        </div>
        <div>
          <label htmlFor={`${baseId}-region`}>{ui.stlFilterRegion}</label>
          <select
            id={`${baseId}-region`}
            value={region}
            onChange={(e) => onRegion(e.target.value as RegionFilter)}
          >
            <option value="all">{ui.stlRegionAll}</option>
            <option value="france">{ui.stlRegionFrance}</option>
            <option value="europe">{ui.stlRegionEurope}</option>
            <option value="international">{ui.stlRegionInternational}</option>
            <option value="global">{ui.stlRegionGlobal}</option>
            <option value="brazil">{ui.stlRegionBrazil}</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${baseId}-category`}>{ui.stlFilterCategory}</label>
          <select
            id={`${baseId}-category`}
            value={category}
            onChange={(e) => onCategory(e.target.value as CategoryFilter)}
          >
            <option value="all">{ui.stlCategoryAll}</option>
            <option value="law">{ui.stlCategoryLaw}</option>
            <option value="standard">{ui.stlCategoryStandard}</option>
          </select>
        </div>
      </div>
    </div>
  );
}