import type { Tool } from '@/lib/types';

export type CategoryToolFilters = {
  q: string;
  types: Set<string>;
  pricing: Set<string>;
  automation: Set<string>;
  steps: Set<string>;
  mcp: boolean | null;
  ai: boolean | null;
  rgaa: boolean | null;
  hasImage: boolean | null;
};

export function emptyCategoryFilters(): CategoryToolFilters {
  return {
    q: '',
    types: new Set(),
    pricing: new Set(),
    automation: new Set(),
    steps: new Set(),
    mcp: null,
    ai: null,
    rgaa: null,
    hasImage: null,
  };
}

type IncluddyOffer = { mcp?: string; ia?: string; rgaa?: string };

function includdyOffers(tool: Tool): IncluddyOffer[] {
  const inc = tool.includdy as { offres?: IncluddyOffer[] } | undefined;
  return inc?.offres ?? [];
}

export function toolHasMcp(tool: Tool): boolean {
  return includdyOffers(tool).some((o) => o.mcp === 'oui');
}

export function toolHasIa(tool: Tool): boolean {
  return includdyOffers(tool).some((o) => o.ia === 'oui');
}

export function toolHasRgaa(tool: Tool): boolean {
  return includdyOffers(tool).some((o) => o.rgaa === 'oui' || o.rgaa === 'oui ');
}

export function toolHasPreviewImage(tool: Tool): boolean {
  const og = tool.og_image as { use?: boolean; thumb?: unknown } | null | undefined;
  if (!og) return false;
  if (og.use === true) return true;
  return Boolean(og.thumb);
}

export function facetValues(tools: Tool[]) {
  const types = [...new Set(tools.map((t) => t.type).filter(Boolean))].sort();
  const pricing = [...new Set(tools.map((t) => t.pricing_model || '').filter(Boolean))].sort();
  const automation = [...new Set(tools.map((t) => t.automation || '').filter(Boolean))].sort();
  const steps = [
    ...new Set(tools.flatMap((t) => t.audit_steps ?? [])),
  ].sort();
  return { types, pricing, automation, steps };
}

export function applyCategoryToolFilters(tools: Tool[], f: CategoryToolFilters): Tool[] {
  return tools.filter((tool) => {
    if (f.q) {
      const hay = `${tool.name} ${tool.vendor} ${tool.pricing_detail || ''} ${tool.analysis || ''}`.toLowerCase();
      if (!hay.includes(f.q.toLowerCase())) return false;
    }
    if (f.types.size && !f.types.has(tool.type)) return false;
    if (f.pricing.size && !f.pricing.has(tool.pricing_model || '')) return false;
    if (f.automation.size && !f.automation.has(tool.automation || '')) return false;
    if (f.steps.size) {
      const ts = new Set(tool.audit_steps || []);
      let ok = false;
      f.steps.forEach((s) => {
        if (ts.has(s)) ok = true;
      });
      if (!ok) return false;
    }
    if (f.mcp !== null && toolHasMcp(tool) !== f.mcp) return false;
    if (f.ai !== null && toolHasIa(tool) !== f.ai) return false;
    if (f.rgaa !== null && toolHasRgaa(tool) !== f.rgaa) return false;
    if (f.hasImage !== null && toolHasPreviewImage(tool) !== f.hasImage) return false;
    return true;
  });
}

export function filtersAreActive(f: CategoryToolFilters): boolean {
  return (
    Boolean(f.q) ||
    f.types.size > 0 ||
    f.pricing.size > 0 ||
    f.automation.size > 0 ||
    f.steps.size > 0 ||
    f.mcp !== null ||
    f.ai !== null ||
    f.rgaa !== null ||
    f.hasImage !== null
  );
}