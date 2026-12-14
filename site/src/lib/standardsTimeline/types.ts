export type TimelineRegion =
  | 'france'
  | 'europe'
  | 'international'
  | 'global'
  | 'brazil';

export type TimelineEvent = {
  id: string;
  year: string;
  date: string;
  title: string;
  country: string;
  category: 'law' | 'standard';
  region: TimelineRegion;
  importance: 'high' | 'critical' | 'normal';
  summary: string;
  details: string;
  impact: string;
  sourceUrl?: string;
  benchmarkId?: string;
};

export type FocusStep = {
  phase: string;
  title: string;
  law: string;
  text: string;
};

export type RegionalFocus = {
  badge: string;
  title: string;
  description: string;
  highlights?: Array<{ value: string; label: string; detail: string }>;
  stepsTitle: string;
  steps: FocusStep[];
  obligationsTitle?: string;
  obligations?: Array<{ title: string; text: string }>;
};

export type StandardsRelationCard = {
  letter: string;
  title: string;
  subtitle: string;
  text: string;
};

export type StandardsTimelineBundle = {
  events: TimelineEvent[];
  focusFr: RegionalFocus;
  focusUs: RegionalFocus;
  focusBr: RegionalFocus;
  standardsRelation: {
    title: string;
    cards: StandardsRelationCard[];
  };
};