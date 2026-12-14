export type AuditStep = { code: string; label: string };

export type Tool = {
  id: string;
  name: string;
  category: string;
  vendor: string;
  type: string;
  platforms?: string[];
  standards?: string[];
  automation?: string;
  pricing_detail?: string;
  pricing_model?: string;
  version?: string;
  version_date?: string;
  strengths_limits?: string;
  audience?: string;
  source_url?: string;
  other_sources?: string[];
  last_verified?: string;
  audit_steps?: string[];
  analysis?: string;
  automation?: string;
  includdy?: Record<string, unknown>;
  og_image?: Record<string, unknown> | null;
};

export type CategoryAnalysis = {
  quoi?: string;
  forces?: string[];
  limites?: string[];
  utilisateurs?: string;
  tendances?: string[];
  manques?: string[];
  sources?: string[];
};

export type CoverageCell = { niveau: string; justification?: string };

export type GapItem = {
  titre: string;
  nature: string;
  texte: string;
  sources?: string[];
};

export type BenchmarkData = {
  meta: {
    title: string;
    updated: string;
    tools_published: number;
    tools_in_base: number;
    categories: string[];
    category_counts: Record<string, number>;
    audit_steps: AuditStep[];
    types: Record<string, string>;
    method: string[];
    enquete_webaim3: Record<string, unknown>;
    autres_comparatifs?: Array<Record<string, string>>;
    licence_donnees?: string;
    includdy?: Record<string, unknown>;
  };
  tools: Tool[];
  category_analysis: Record<string, CategoryAnalysis>;
  coverage_matrix: {
    cells: Record<string, Record<string, CoverageCell>>;
  };
  gaps_synthesis: GapItem[];
};