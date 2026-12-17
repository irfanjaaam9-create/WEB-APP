import type { Metadata } from 'next';
import ServicePage from '@/components/site/ServicePage';
import { serviceContent } from '@/lib/services-content';
import { pageMeta, snippet } from '@/lib/seo';

export const revalidate = 60;

const s = serviceContent['production-monitoring'];
export const metadata: Metadata = pageMeta({ title: 'Machinery Production Monitoring in China', description: snippet(s.intro), path: '/production-monitoring', image: s.image });

export default function ProductionMonitoringPage() {
  return <ServicePage slug="production-monitoring" />;
}
