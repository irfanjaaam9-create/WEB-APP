import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import FaqSection from '@/components/site/FaqSection';
import JsonLd from '@/components/seo/JsonLd';
import { getPublicSettings } from '@/lib/public-data';
import { getGuide, guides } from '@/lib/guides';
import { SITE_URL, absoluteUrl, breadcrumbSchema, pageMeta } from '@/lib/seo';

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMeta({ title: g.metaTitle, description: g.description, path: `/guides/${g.slug}`, image: g.image, imageAlt: g.imageAlt, type: 'article' });
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const settings = await getPublicSettings();
  const url = absoluteUrl(`/guides/${g.slug}`);
  const others = guides.filter((x) => x.slug !== g.slug);
  const updated = new Date(g.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/guides' },
            { name: g.title, path: `/guides/${g.slug}` },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            '@id': `${url}#article`,
            headline: g.title,
            description: g.description,
            url,
            mainEntityOfPage: url,
            image: [absoluteUrl(g.image)],
            datePublished: g.updated,
            dateModified: g.updated,
            inLanguage: 'en',
            author: { '@id': `${SITE_URL}/#organization` },
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        ]}
      />
      <PageHero eyebrow="Buyer guide" title={g.title} image={g.image} crumbs={[{ label: 'Guides', href: '/guides' }, { label: g.title }]} />

      <article className="bg-paper py-16 md:py-24">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="space-y-6 border-t-2 border-ink pt-6 lg:sticky lg:top-28">
              <div>
                <div className="eyebrow text-steel">Updated</div>
                <p className="mt-1 font-medium"><time dateTime={g.updated}>{updated}</time></p>
              </div>
              <div>
                <div className="eyebrow text-steel">Written by</div>
                <p className="mt-1 font-medium">The MachineGate team, Qingdao</p>
              </div>
              <nav aria-label="On this page">
                <div className="eyebrow text-steel">On this page</div>
                <ul className="mt-3 space-y-2 text-sm">
                  {g.sections.map((s) => (
                    <li key={s.heading}><a href={`#${slugify(s.heading)}`} className="text-steel hover:text-ink">{s.heading}</a></li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <div className="max-w-3xl lg:col-span-8 lg:col-start-5">
            <p className="border-l-4 border-signal pl-6 text-xl leading-relaxed text-ink md:text-2xl">{g.summary}</p>

            {g.sections.map((s) => (
              <section key={s.heading} id={slugify(s.heading)} className="scroll-mt-28">
                <h2 className="mt-14 font-heading text-3xl font-semibold tracking-[-0.02em]">{s.heading}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-5 text-lg leading-relaxed text-ink/85">{p}</p>
                ))}
                {s.list &&
                  (s.ordered ? (
                    <ol className="mt-5 list-decimal space-y-2 pl-6 text-lg leading-relaxed text-ink/85">{s.list.map((li) => <li key={li}>{li}</li>)}</ol>
                  ) : (
                    <ul className="mt-5 list-disc space-y-2 pl-6 text-lg leading-relaxed text-ink/85">{s.list.map((li) => <li key={li}>{li}</li>)}</ul>
                  ))}
                {s.table && (
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full border-collapse text-left text-[15px]">
                      <thead>
                        <tr>{s.table.head.map((h) => <th key={h} scope="col" className="border-b-2 border-ink py-3 pr-4 font-semibold">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((r) => (
                          <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row" className="border-b border-line py-3 pr-4 align-top font-medium">{c}</th> : <td key={i} className="border-b border-line py-3 pr-4 align-top text-steel">{c}</td>))}</tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            <div className="mt-16 border-t border-line pt-8">
              <div className="eyebrow text-steel">Related</div>
              <ul className="mt-4 flex flex-wrap gap-3">
                {g.related.map((r) => (
                  <li key={r.href}><Link href={r.href} className="btn-outline">{r.label} <ArrowRight className="h-4 w-4" /></Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>

      <FaqSection faqs={g.faqs} title="Questions on this topic." />

      {others.length > 0 && (
        <section className="border-t border-line bg-paper-2 py-16">
          <div className="shell">
            <div className="eyebrow text-steel">More guides</div>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}><Link href={`/guides/${o.slug}`} className="block border border-line bg-paper p-6 font-heading text-xl font-semibold hover:text-signal-deep">{o.title}</Link></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand email={settings.contactEmail} />
    </>
  );
}
