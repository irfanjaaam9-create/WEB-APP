import { notFound } from 'next/navigation';
import { getPolicyPageBySlug } from '@/lib/policy-pages';
import PolicyView from '@/components/site/PolicyView';
import type { Metadata } from 'next';
import { pageMeta, snippet } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const policy = (await getPolicyPageBySlug(slug).catch(() => null)) as { title?: string; summary?: string; content?: string } | null;
  if (!policy) return { robots: { index: false } };
  return pageMeta({ title: policy.title || slug, description: snippet(policy.summary || policy.content || policy.title), path: `/${slug}` });
}

export const revalidate = 300;

export default async function CustomPolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy: any = await getPolicyPageBySlug(slug).catch(() => null);
  if (!policy) notFound();
  return <PolicyView title={policy.title} summary={policy.summary} content={policy.content} />;
}
