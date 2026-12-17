import type { Metadata } from 'next';
import ServicePage from '@/components/site/ServicePage';
import { serviceContent } from '@/lib/services-content';
import { pageMeta, snippet } from '@/lib/seo';

export const revalidate = 60;

const s = serviceContent['video-factory-visit'];
export const metadata: Metadata = pageMeta({ title: 'Live Video Factory Visit in China for Machinery Buyers', description: snippet(s.intro), path: '/video-factory-visit', image: s.image });

export default function VideoFactoryVisitPage() {
  return <ServicePage slug="video-factory-visit" />;
}
