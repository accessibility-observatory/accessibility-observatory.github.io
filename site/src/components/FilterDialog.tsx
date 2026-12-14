import * as Dialog from '@radix-ui/react-dialog';
import * as Checkbox from '@radix-ui/react-checkbox';
import { useMemo, useState } from 'react';
import { useSite } from '@/context/SiteContext';
import { uiFormat } from '@/i18n/loadUi';
import type { Tool } from '@/lib/types';

export type FilterState = {
  q: string;
  categories: Set<string>;
  steps: Set<string>;
  types: Set<string>;
};

const defaultFilters = (): FilterState => ({
  q: '',
  categories: new Set(),
  steps: new Set(),
  types: new Set(),
});

export function applyFilters(tools: Tool[], f: FilterState): Tool[] {
  return tools.filter((t) => {
    if (f.q) {
      const hay = `${t.name} ${t.vendor} ${t.analysis || ''}`.toLowerCase();
      if (!hay.includes(f.q.toLowerCase())) return false;
    }
    if (f.categories.size && !f.categories.has(t.category)) return false;
    if (f.types.size && !f.types.has(t.type)) return false;
    if (f.steps.size) {
      const ts = new Set(t.audit_steps || []);
      let ok = false;
      f.steps.forEach((s) => {
        if (ts.has(s)) ok = true;
      });
      if (!ok) return false;
    }
    return true;
  });
}

export function FilterDialog({
  tools,
  onApply,
}: {
  tools: Tool[];
  onApply: (ids: string[]) => void;
}) {
  const { ui, data } = useSite();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState<FilterState>(defaultFilters);
  const matches = useMemo(() => applyFilters(tools, f), [tools, f]);
  const types = [...new Set(tools.map((t) => t.type))].sort();
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="chrome-btn" data-testid="filter-trigger">
        {ui.filterTitle}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog-content" aria-labelledby="filter-dialog-title">
          <Dialog.Title asChild>
            <h2 id="filter-dialog-title">{ui.filterTitle}</h2>
          </Dialog.Title>
          <p>
            <label>
              {ui.filterSearch}
              <input
                type="search"
                value={f.q}
                onChange={(e) => setF({ ...f, q: e.target.value })}
                style={{ display: 'block', width: '100%', marginTop: '0.25rem' }}
              />
            </label>
          </p>
          <fieldset>
            <legend>{ui.categoryCol}</legend>
            {data.meta.categories.map((c) => (
              <label key={c} style={{ display: 'block' }}>
                <Checkbox.Root
                  checked={f.categories.has(c)}
                  onCheckedChange={(ch) => {
                    const next = new Set(f.categories);
                    if (ch) next.add(c);
                    else next.delete(c);
                    setF({ ...f, categories: next });
                  }}
                />
                {c}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>{ui.stepsLabel}</legend>
            {data.meta.audit_steps.map((s) => (
              <label key={s.code} style={{ display: 'block' }}>
                <Checkbox.Root
                  checked={f.steps.has(s.code)}
                  onCheckedChange={(ch) => {
                    const next = new Set(f.steps);
                    if (ch) next.add(s.code);
                    else next.delete(s.code);
                    setF({ ...f, steps: next });
                  }}
                />
                {s.label}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>{ui.typeLabel}</legend>
            {types.map((t) => (
              <label key={t} style={{ display: 'block' }}>
                <Checkbox.Root
                  checked={f.types.has(t)}
                  onCheckedChange={(ch) => {
                    const next = new Set(f.types);
                    if (ch) next.add(t);
                    else next.delete(t);
                    setF({ ...f, types: next });
                  }}
                />
                {t}
              </label>
            ))}
          </fieldset>
          <p role="status">{uiFormat(ui.filterStatus, { n: matches.length })}</p>
          <h3 className="vh">{ui.filterApply}</h3>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
            <button
              type="button"
              className="chrome-btn"
              onClick={() => {
                setF(defaultFilters());
              }}
            >
              {ui.filterClear}
            </button>
            <button
              type="button"
              className="chrome-btn"
              onClick={() => {
                onApply(matches.map((m) => m.id));
                setOpen(false);
              }}
            >
              {ui.filterApply}
            </button>
          </div>
          <Dialog.Close className="chrome-btn" style={{ marginTop: '0.5rem' }}>
            ×
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}