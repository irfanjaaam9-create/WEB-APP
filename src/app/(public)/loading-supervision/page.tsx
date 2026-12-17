import type { Metadata } from 'next';
import ServicePage from '@/components/site/ServicePage';
import { serviceContent } from '@/lib/services-content';
import { pageMeta, snippet } from '@/lib/seo';

export const revalidate = 60;

const s = serviceContent['loading-supervision'];
export const metadata: Metadata = pageMeta({ title: 'Container Loading Supervision in China', description: snippet(s.intro), path: '/loading-supervision', image: s.image });

export default function LoadingSupervisionPage() {
  return <ServicePage slug="loading-supervision" />;
}
