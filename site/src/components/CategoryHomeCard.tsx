import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORY_ACCENTS } from '@/lib/categoryVisual';

const ICONS: Record<(typeof CATEGORY_ACCENTS)[number]['icon'], JSX.Element> = {
  engine: (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 4h8l2 4v4h2v6H4v-6h2V8l2-4zm2 2v4h4V6h-4zm-2 8v2h8v-2H8z"
      />
    </svg>
  ),
  inspect: (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path
        fill="currentColor"
        d="M10 2a8 8 0 1 0 5.3 13.7l4 4 1.4-1.4-4-4A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"
      />
    </svg>
  ),
  bookmark: (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path fill="currentColor" d="M6 2h12v20l-6-4-6 4V2z" />
    </svg>
  ),
  devtools: (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path fill="currentColor" d="M4 6h16v12H4V6zm2 2v8h12V8H6zm2 2h8v2H8v-2zm0 3h5v2H8v-2z" />
    </svg>
  ),
  contrast: (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2v16a8 8 0 0 1 0-16z" />
    </svg>
  ),
  assistive: (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm-7 9c0-2.8 5-4 7-4s7 1.2 7 4v1H5v-1zm2 3h10v2H7v-2z"
      />
    </svg>
  ),
  document: (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path fill="currentColor" d="M8 2h8l4 4v16H8V2zm6 1.5V8h3.5L14 3.5zM10 12h8v2h-8v-2zm0 4h6v2h-6v-2z" />
    </svg>
  ),
  report: (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path fill="currentColor" d="M6 2h9l5 5v15H6V2zm8 1.5V8h3.5L14 3.5zM8 12h9v2H8v-2zm0 4h9v2H8v-2zm0 4h6v2H8v-2z" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path
        fill="currentColor"
        d="m12 2 2.2 5.8L20 10l-5.8 2.2L12 18l-2.2-5.8L4 10l5.8-2.2L12 2z"
      />
    </svg>
  ),
};

type Props = {
  to: string;
  title: string;
  count: number;
  index: number;
};

export function CategoryHomeCard({ to, title, count, index }: Props) {
  const accent = CATEGORY_ACCENTS[index] ?? CATEGORY_ACCENTS[0];
  const icon = ICONS[accent.icon];
  return (
    <Link
      className="card card--category"
      to={to}
      style={
        {
          '--cat-accent': `hsl(${accent.hue} 72% 36%)`,
        } as CSSProperties
      }
    >
      <span className="card__icon">{icon}</span>
      <strong>{title}</strong>
      <div className="card__count">{count}</div>
    </Link>
  );
}