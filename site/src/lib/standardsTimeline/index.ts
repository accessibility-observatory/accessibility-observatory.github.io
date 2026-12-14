import type { Locale } from '@/lib/locale';
import type { Tool } from '@/lib/types';
import { standardsTimelineEn } from './content.en';
import { standardsTimelineFr } from './content.fr';
import { standardsTimelinePt } from './content.pt';
import type { StandardsTimelineBundle, TimelineEvent } from './types';

const bundles: Record<Locale, StandardsTimelineBundle> = {
  en: standardsTimelineEn,
  fr: standardsTimelineFr,
  pt: standardsTimelinePt,
};

function yearSortKey(year: string): number {
  const n = parseInt(year, 10);
  return Number.isFinite(n) ? n : 0;
}

/** Enrich timeline events with live benchmark URLs and fill gaps for category tools. */
export function resolveTimelineEvents(bundle: StandardsTimelineBundle, tools: Tool[]): TimelineEvent[] {
  const byBenchmark = new Map<string, TimelineEvent>();
  for (const ev of bundle.events) {
    if (ev.benchmarkId) byBenchmark.set(ev.benchmarkId, ev);
  }

  const merged = [...bundle.events];

  for (const tool of tools) {
    const existing = byBenchmark.get(tool.id);
    if (existing) {
      if (!existing.sourceUrl && tool.source_url) existing.sourceUrl = tool.source_url;
      continue;
    }

    const versionDate = tool.version_date && tool.version_date !== '—' ? tool.version_date : '';
    const year = versionDate ? versionDate.slice(0, 4) : '—';
    merged.push({
      id: `benchmark-${tool.id}`,
      year: year === '—' ? '—' : year,
      date: versionDate || '—',
      title: tool.name,
      country: tool.vendor,
      category: 'standard',
      region: 'global',
      importance: 'normal',
      summary: tool.strengths_limits || tool.analysis || tool.name,
      details: tool.analysis || tool.strengths_limits || '',
      impact: '',
      sourceUrl: tool.source_url,
      benchmarkId: tool.id,
    });
  }

  return merged.sort((a, b) => yearSortKey(a.year) - yearSortKey(b.year));
}

export function getStandardsTimelineBundle(locale: Locale): StandardsTimelineBundle {
  return bundles[locale];
}