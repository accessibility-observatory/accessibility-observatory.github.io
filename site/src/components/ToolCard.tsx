import { useSite } from '@/context/SiteContext';
import { ExternalLink } from './ExternalLink';
import type { Tool } from '@/lib/types';

export function ToolCard({ tool }: { tool: Tool }) {
  const { ui } = useSite();
  const steps = tool.audit_steps?.join(', ') || ui.na;
  return (
    <article className="card" id={tool.id}>
      <h3>
        {tool.source_url ? <ExternalLink href={tool.source_url}>{tool.name}</ExternalLink> : tool.name}
      </h3>
      <p>
        <span className="label">{ui.vendorType}</span> {tool.vendor} — {tool.type}
      </p>
      <p>
        <span className="label">{ui.price}</span> {tool.pricing_model || tool.pricing_detail || '—'}
      </p>
      {tool.strengths_limits && (
        <p>
          <span className="label label--facts">{ui.facts}</span> {tool.strengths_limits}
        </p>
      )}
      {tool.analysis && (
        <p>
          <span className="label label--analysis">{ui.analysis}</span> {tool.analysis}
        </p>
      )}
      <p>
        <span className="label">{ui.stepsLabel}</span> {steps}
      </p>
    </article>
  );
}