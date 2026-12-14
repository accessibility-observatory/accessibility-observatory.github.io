import { useSite } from '@/context/SiteContext';

export function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  const { ui } = useSite();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="vh"> {ui.newTab}</span>
    </a>
  );
}