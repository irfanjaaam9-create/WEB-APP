import type { Metadata } from 'next';
import ServicePage from '@/components/site/ServicePage';
import { serviceContent } from '@/lib/services-content';
import { pageMeta, snippet } from '@/lib/seo';

export const revalidate = 60;

const s = serviceContent['fat-support'];
export const metadata: Metadata = pageMeta({ title: 'Factory Acceptance Test (FAT) Support in China', description: snippet(s.intro), path: '/fat-support', image: s.image });

export default function FatSupportPage() {
  return <ServicePage slug="fat-support" />;
}
