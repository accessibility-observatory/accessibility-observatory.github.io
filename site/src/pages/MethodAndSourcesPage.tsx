import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { MethodSourcesSectionNav } from '@/components/MethodSourcesSectionNav';
import { ComparisonsSection } from '@/components/home/ComparisonsSection';
import { CoverageSection } from '@/components/home/CoverageSection';
import { GapsSection } from '@/components/home/GapsSection';
import { MethodSection } from '@/components/home/MethodSection';
import { SurveySection } from '@/components/home/SurveySection';
import { useSite } from '@/context/SiteContext';

export function MethodAndSourcesPage() {
  const { ui } = useSite();
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace(/^#/, '');
    const el = document.getElementById(id);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <Breadcrumbs trail={[{ label: ui.breadcrumbMethod }]} />
      <h1 className="section-heading page-title">{ui.methodTitle}</h1>
      <MethodSourcesSectionNav />
      <MethodSection showTitle={false} />
      <CoverageSection />
      <GapsSection />
      <SurveySection />
      <ComparisonsSection />
    </>
  );
}