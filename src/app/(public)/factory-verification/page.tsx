import type { Metadata } from 'next';
import ServicePage from '@/components/site/ServicePage';
import { serviceContent } from '@/lib/services-content';
import { pageMeta, snippet } from '@/lib/seo';

export const revalidate = 60;

const s = serviceContent['factory-verification'];
export const metadata: Metadata = pageMeta({ title: 'Factory Verification in China for Machinery Buyers', description: snippet(s.intro), path: '/factory-verification', image: s.image });

export default function FactoryVerificationPage() {
  return <ServicePage slug="factory-verification" />;
}
