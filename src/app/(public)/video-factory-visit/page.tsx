import type { Metadata } from 'next';
import ServicePage from '@/components/site/ServicePage';
import { serviceContent } from '@/lib/services-content';

export const revalidate = 60;

const s = serviceContent['video-factory-visit'];
export const metadata: Metadata = { title: s.name, description: s.intro };

export default function VideoFactoryVisitPage() {
  return <ServicePage slug="video-factory-visit" />;
}
