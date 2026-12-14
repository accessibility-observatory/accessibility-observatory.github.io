import { useMemo } from 'react';
import { useSite } from '@/context/SiteContext';
import { uiFormat } from '@/i18n/loadUi';
import {
  applyCategoryToolFilters,
  emptyCategoryFilters,
  facetValues,
  filtersAreActive,
  type CategoryToolFilters,
} from '@/lib/categoryToolFilters';
import type { Tool } from '@/lib/types';

function toggleInSet(set: Set<string>, value: string, on: boolean): Set<string> {
  const next = new Set(set);
  if (on) next.add(value);
  else next.delete(value);
  return next;
}

const AUTOMATION_LABEL_KEY: Record<string, 'filterAutomationAuto' | 'filterAutomationMixed' | 'filterAutomationManual'> = {
  automatisé: 'filterAutomationAuto',
  mixte: 'filterAutomationMixed',
  manuel: 'filterAutomationManual',
  automated: 'filterAutomationAuto',
  mixed: 'filterAutomationMixed',
  manual: 'filterAutomationManual',
};

export function CategoryToolFilters({
  tools,
  filters: f,
  onFiltersChange: setF,
}: {
  tools: Tool[];
  filters: CategoryToolFilters;
  onFiltersChange: (next: CategoryToolFilters) => void;
}) {
  const { ui, data } = useSite();
  const facets = useMemo(() => facetValues(tools), [tools]);
  const filtered = useMemo(() => applyCategoryToolFilters(tools, f), [tools, f]);

  const stepLabel = (code: string) =>
    data.meta.audit_steps.find((s) => s.code === code)?.label ?? code;

  const typeLabel = (code: string) => data.meta.types[code] ?? code;

  const automationLabel = (code: string) => {
    const key = AUTOMATION_LABEL_KEY[code];
    return key ? ui[key] : code;
  };

  return (
    <section className="category-filters content-section" aria-labelledby="category-filters-title">
      <h2 id="category-filters-title" className="vh">
        {ui.filterTitle}
      </h2>
      <div className="category-filters__row">
        <label className="category-filters__search">
          <span>{ui.filterSearch}</span>
          <input
            type="search"
            value={f.q}
            onChange={(e) => setF({ ...f, q: e.target.value })}
            autoComplete="off"
          />
        </label>
        {filtersAreActive(f) ? (
          <button
            type="button"
            className="filter-chip filter-chip--action"
            onClick={() => setF(emptyCategoryFilters())}
          >
            {ui.filterClear}
          </button>
        ) : null}
        <p className="category-filters__status" role="status">
          {uiFormat(ui.filterStatus, { n: filtered.length })}
        </p>
      </div>

      <div className="category-filters__groups">
        {facets.types.length > 0 ? (
          <fieldset className="filter-group">
            <legend>{ui.typeLabel}</legend>
            <div className="filter-chips">
              {facets.types.map((t) => (
                <label key={t} className="filter-chip">
                  <input
                    type="checkbox"
                    checked={f.types.has(t)}
                    onChange={(e) => setF({ ...f, types: toggleInSet(f.types, t, e.target.checked) })}
                  />
                  <span>{typeLabel(t)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {facets.pricing.length > 0 ? (
          <fieldset className="filter-group">
            <legend>{ui.pricingLabel}</legend>
            <div className="filter-chips">
              {facets.pricing.map((p) => (
                <label key={p} className="filter-chip">
                  <input
                    type="checkbox"
                    checked={f.pricing.has(p)}
                    onChange={(e) => setF({ ...f, pricing: toggleInSet(f.pricing, p, e.target.checked) })}
                  />
                  <span>{p}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {facets.automation.length > 0 ? (
          <fieldset className="filter-group">
            <legend>{ui.filterAutomation}</legend>
            <div className="filter-chips">
              {facets.automation.map((a) => (
                <label key={a} className="filter-chip">
                  <input
                    type="checkbox"
                    checked={f.automation.has(a)}
                    onChange={(e) =>
                      setF({ ...f, automation: toggleInSet(f.automation, a, e.target.checked) })
                    }
                  />
                  <span>{automationLabel(a)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {facets.steps.length > 0 ? (
          <fieldset className="filter-group">
            <legend>{ui.filterAuditStep}</legend>
            <div className="filter-chips">
              {facets.steps.map((code) => (
                <label key={code} className="filter-chip">
                  <input
                    type="checkbox"
                    checked={f.steps.has(code)}
                    onChange={(e) => setF({ ...f, steps: toggleInSet(f.steps, code, e.target.checked) })}
                  />
                  <span>{stepLabel(code)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        <fieldset className="filter-group">
          <legend>{ui.filterCapabilities}</legend>
          <div className="category-filters__capabilities">
            {(
              [
                ['mcp', ui.filterCapMcp],
                ['ai', ui.filterCapIa],
                ['rgaa', ui.filterCapRgaa],
                ['hasImage', ui.filterCapImage],
              ] as const
            ).map(([key, label]) => {
              const value = f[key];
              const tri = value === null ? 'any' : value ? 'yes' : 'no';
              return (
                <div key={key} className="filter-tri">
                  <span className="filter-tri__label">{label}</span>
                  <div className="filter-tri__opts" role="group" aria-label={label}>
                    {(
                      [
                        ['any', ui.filterCapAny],
                        ['yes', ui.filterCapYes],
                        ['no', ui.filterCapNo],
                      ] as const
                    ).map(([v, optLabel]) => (
                      <button
                        key={v}
                        type="button"
                        className={`filter-chip filter-chip--action${tri === v ? ' filter-chip--active' : ''}`}
                        aria-pressed={tri === v}
                        onClick={() =>
                          setF({
                            ...f,
                            [key]: v === 'any' ? null : v === 'yes',
                          })
                        }
                      >
                        {optLabel}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </fieldset>
      </div>
    </section>
  );
}