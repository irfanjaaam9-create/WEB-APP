import { notFound } from 'next/navigation';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import { getCaseBySlug, getPublicSettings } from '@/lib/public-data';
import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL, absoluteUrl, breadcrumbSchema, pageMeta, snippet } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = await getCaseBySlug(slug);
  if (!cs) return { robots: { index: false } };
  return pageMeta({
    title: cs.title,
    description: snippet(cs.excerpt || cs.content),
    path: `/cases/${cs.slug}`,
    image: cs.images?.[0]?.url,
    type: 'article',
  });
}

export const revalidate = 60;

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = await getCaseBySlug(slug);
  if (!cs) notFound();
  const settings = await getPublicSettings();

  const caseUrl = absoluteUrl(`/cases/${cs.slug}`);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/cases' },
            { name: cs.title, path: `/cases/${cs.slug}` },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: cs.title,
            description: snippet(cs.excerpt || cs.content),
            url: caseUrl,
            mainEntityOfPage: caseUrl,
            ...(cs.images?.[0]?.url ? { image: [absoluteUrl(cs.images[0].url)] } : {}),
            ...(cs.publishedAt ? { datePublished: new Date(cs.publishedAt).toISOString() } : {}),
            ...(cs.updatedAt ? { dateModified: new Date(cs.updatedAt).toISOString() } : {}),
            author: { '@id': `${SITE_URL}/#organization` },
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        ]}
      />
      <PageHero eyebrow={[cs.location, cs.productCategory].filter(Boolean).join(' · ') || 'Project'} title={cs.title} intro={cs.excerpt} image={cs.images?.[0]?.url} crumbs={[{ label: 'Projects', href: '/cases' }, { label: cs.title }]} />
      <section className="bg-paper py-20">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <dl className="space-y-6 border-t-2 border-ink pt-6">
              {cs.clientName && (<div><dt className="eyebrow text-steel">Client</dt><dd className="mt-1 font-medium">{cs.clientName}</dd></div>)}
              {cs.location && (<div><dt className="eyebrow text-steel">Location</dt><dd className="mt-1 font-medium">{cs.location}</dd></div>)}
              {cs.publishedAt && (<div><dt className="eyebrow text-steel">Date</dt><dd className="mt-1 font-medium">{new Date(cs.publishedAt).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</dd></div>)}
            </dl>
          </aside>
          <article
            className="max-w-none text-lg leading-relaxed text-ink/85 lg:col-span-8 lg:col-start-5 [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:text-ink [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold [&_li]:mt-2 [&_p]:mt-5 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: cs.content || '' }}
          />
        </div>
        {cs.images?.length > 1 && (
          <div className="shell mt-16 grid gap-4 md:grid-cols-2">
            {cs.images.slice(1).map((img: any) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={img.url} src={img.url} alt={cs.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            ))}
          </div>
        )}
      </section>
      <CtaBand email={settings.contactEmail} />
    </>
  );
}
