import { notFound } from 'next/navigation';
import { getPolicyPageBySlug } from '@/lib/policy-pages';
import PolicyView from '@/components/site/PolicyView';

export const revalidate = 300;

export default async function CustomPolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy: any = await getPolicyPageBySlug(slug).catch(() => null);
  if (!policy) notFound();
  return <PolicyView title={policy.title} summary={policy.summary} content={policy.content} />;
}
