import type { Metadata } from 'next';
import ServicePage from '@/components/site/ServicePage';
import { serviceContent } from '@/lib/services-content';
import { pageMeta, snippet } from '@/lib/seo';

export const revalidate = 60;

const s = serviceContent['machinery-risk-review'];
export const metadata: Metadata = pageMeta({ title: 'Machinery Risk Review: Check a Chinese Supplier Before You Pay', description: snippet(s.intro), path: '/machinery-risk-review', image: s.image });

export default function MachineryRiskReviewPage() {
  return <ServicePage slug="machinery-risk-review" />;
}
