import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { standardsTimelineEn } from '../src/lib/standardsTimeline/content.en.ts';
import { standardsTimelineFr } from '../src/lib/standardsTimeline/content.fr.ts';
import { standardsTimelinePt } from '../src/lib/standardsTimeline/content.pt.ts';

const repoData = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'data');
mkdirSync(repoData, { recursive: true });

const bundles = [
  ['timeline.en.json', standardsTimelineEn],
  ['timeline.fr.json', standardsTimelineFr],
  ['timeline.pt.json', standardsTimelinePt],
] as const;

for (const [name, bundle] of bundles) {
  writeFileSync(join(repoData, name), `${JSON.stringify(bundle, null, 2)}\n`);
}

console.log(`export-timeline-json — wrote ${bundles.length} files to ${repoData}`);