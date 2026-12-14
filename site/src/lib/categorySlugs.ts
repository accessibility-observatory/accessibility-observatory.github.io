export const CATEGORY_SLUGS = [
  'engines-checkers-platforms',
  'manual-guided-inspection',
  'bookmarklets',
  'devtools-audit-browsers',
  'contrast-colour-visual-safety',
  'assistive-technologies',
  'pdf-documents-media',
  'audit-management-reports',
  'emerging-ide-mcp-ai',
  'standards-guidelines',
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export function slugForCategoryIndex(index: number): CategorySlug {
  return CATEGORY_SLUGS[index] ?? CATEGORY_SLUGS[0];
}

export function indexForSlug(slug: string): number {
  const i = CATEGORY_SLUGS.indexOf(slug as CategorySlug);
  return i >= 0 ? i : -1;
}