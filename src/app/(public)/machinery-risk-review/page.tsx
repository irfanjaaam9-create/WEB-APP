import type { Metadata } from 'next';
import ServicePage from '@/components/site/ServicePage';
import { serviceContent } from '@/lib/services-content';

export const revalidate = 60;

const s = serviceContent['machinery-risk-review'];
export const metadata: Metadata = { title: s.name, description: s.intro };

export default function MachineryRiskReviewPage() {
  return <ServicePage slug="machinery-risk-review" />;
}
