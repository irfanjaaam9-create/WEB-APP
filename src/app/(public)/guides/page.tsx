import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import JsonLd from '@/components/seo/JsonLd';
import { getPublicSettings } from '@/lib/public-data';
import { guides } from '@/lib/guides';
import { absoluteUrl, breadcrumbSchema, pageMeta, webPageSchema } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Buyer Guides: Importing Machinery from China',
  description: 'Practical guides for machinery buyers: how to import from China, roll forming machine checklist, planning a wood pallet line, and what to check before you pay.',
  path: '/guides',
});

export default async function GuidesIndex() {
  const settings = await getPublicSettings();
  return (
    <>
      <JsonLd
        data={[
          { ...webPageSchema({ type: 'CollectionPage', name: 'MachineGate buyer guides', description: 'Guides for importing machinery from China.', path: '/guides' }),
            mainEntity: { '@type': 'ItemList', itemListElement: guides.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/guides/${g.slug}`), name: g.title })) } },
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }]),
        ]}
      />
      <PageHero
        eyebrow="Buyer guides"
        title="Buying machinery from China, explained."
        intro="What we check on the factory floor, written down so you can use it whether you work with us or not."
        image="/media/inspection-samples.jpg"
        crumbs={[{ label: 'Guides' }]}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="group flex flex-col justify-between gap-8 border border-line bg-paper p-7 transition hover:border-ink">
              <div>
                <div className="eyebrow text-steel">Guide</div>
                <h2 className="mt-4 font-heading text-2xl font-semibold leading-tight tracking-[-0.02em] group-hover:text-signal-deep">{g.title}</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-steel">{g.description}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 self-end text-steel transition group-hover:text-ink" />
            </Link>
          ))}
        </div>
      </section>
      <CtaBand email={settings.contactEmail} />
    </>
  );
}
