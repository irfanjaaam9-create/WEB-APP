import type { Metadata } from 'next';
import ServicePage from '@/components/site/ServicePage';
import { serviceContent } from '@/lib/services-content';

export const revalidate = 60;

const s = serviceContent['factory-verification'];
export const metadata: Metadata = { title: s.name, description: s.intro };

export default function FactoryVerificationPage() {
  return <ServicePage slug="factory-verification" />;
}
