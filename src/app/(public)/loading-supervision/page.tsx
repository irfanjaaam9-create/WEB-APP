import type { Metadata } from 'next';
import ServicePage from '@/components/site/ServicePage';
import { serviceContent } from '@/lib/services-content';

export const revalidate = 60;

const s = serviceContent['loading-supervision'];
export const metadata: Metadata = { title: s.name, description: s.intro };

export default function LoadingSupervisionPage() {
  return <ServicePage slug="loading-supervision" />;
}
