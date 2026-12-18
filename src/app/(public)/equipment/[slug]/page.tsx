import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, ShieldCheck, Info } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import MediaCarousel from '@/components/site/MediaCarousel';
import CtaBand from '@/components/site/CtaBand';
import { categorySlugsFor, getPublicSettings, getPublishedProducts, mergeCategories } from '@/lib/public-data';
import { machineryCategories } from '@/lib/catalog';
import { categorySeo, pageMeta, snippet, breadcrumbSchema, absoluteUrl, SITE_URL } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import FaqSection from '@/components/site/FaqSection';
import { categoryFaqs } from '@/lib/faq-content';
import { guides } from '@/lib/guides';

export const revalidate = 60;

export function generateStaticParams() {
  return machineryCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = machineryCategories.find((x) => x.slug === slug);
  if (c) {
    const seo = categorySeo[slug];
    return pageMeta({
      title: seo?.title || `${c.name} from China`,
      description: seo?.description || snippet(c.overview),
      path: `/equipment/${slug}`,
      image: c.image,
      imageAlt: c.imageAlt,
    });
  }
  // Categories added in the admin
  const settings = await getPublicSettings();
  const a = mergeCategories(settings).find((x) => x.slug === slug);
  return a ? pageMeta({ title: `${a.name} from China`, description: snippet(a.overview || a.short), path: `/equipment/${slug}`, image: a.image }) : {};
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const settings = await getPublicSettings();
  const categories = mergeCategories(settings);
  const index = categories.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const category = categories[index];

  const adminMachines = settings.adminMachines.filter((m) => category.adminId && m.categoryId === category.adminId);
  const products = await getPublishedProducts({ category: { $in: categorySlugsFor(slug) } });
  const next = categories[(index + 1) % categories.length];
  const heroVideo = category.media?.find((m) => m.type === 'video');
  const isProductShot = category.image?.includes('/hem-');

  const pageUrl = absoluteUrl(`/equipment/${category.slug}`);
  const schema = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/equipment' },
      { name: category.name, path: `/equipment/${category.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: `${category.name} sourcing from China`,
      serviceType: 'Machinery sourcing, factory inspection and export',
      description: snippet(category.overview, 300),
      url: pageUrl,
      provider: { '@id': `${SITE_URL}/#organization` },
      ...(category.image ? { image: absoluteUrl(category.image) } : {}),
      ...(category.buyers.length ? { audience: category.buyers.map((b) => ({ '@type': 'BusinessAudience', name: b })) } : {}),
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow={category.eyebrow || 'Products'}
        title={category.name}
        intro={category.short}
        image={isProductShot ? undefined : heroVideo?.poster || category.image}
        video={heroVideo?.src}
        crumbs={[{ label: 'Products', href: '/equipment' }, { label: category.name }]}
      >
        <div className="flex flex-wrap gap-4">
          <Link href={`/contact?interest=${encodeURIComponent(category.name)}`} className="btn-secondary">
            Request a quotation <ArrowRight className="h-4 w-4" />
          </Link>
          <a href="#checks" className="btn-ghost-light">What we check</a>
        </div>
      </PageHero>

      {/* Overview */}
      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="eyebrow text-steel">Overview</div>
            <p className="mt-6 font-heading text-2xl font-medium leading-[1.3] tracking-[-0.02em] md:text-[2rem]">{category.overview}</p>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
            {isProductShot && category.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={category.image} alt={category.imageAlt || category.name} className="mb-8 w-full bg-white object-contain p-6" />
            )}
            {category.buyers.length > 0 && (
              <div className="border-t-2 border-ink pt-6">
                <div className="eyebrow text-steel">Typical buyers</div>
                <ul className="mt-4 space-y-2.5">
                  {category.buyers.map((b) => (
                    <li key={b} className="flex gap-3 text-[15px]"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" />{b}</li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Machine types */}
      {category.machines.length > 0 && (
        <section className="border-t border-line bg-paper py-20 md:py-28">
          <div className="shell">
            <Reveal>
              <div className="eyebrow text-steel">What we supply</div>
              <h2 className="h-display mt-5 text-4xl sm:text-5xl">{category.models ? 'Equipment range' : 'Machines in this line'}</h2>
            </Reveal>
            <div className="mt-12 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
              {category.machines.map((m, i) => (
                <Reveal key={m} delay={(i % 3) * 70} className="flex gap-5 border-b border-r border-line p-7">
                  <span className="eyebrow pt-1 text-signal-deep">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-heading text-xl font-medium leading-snug tracking-[-0.01em]">{m}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Models with specifications (e.g. hematology) */}
      {category.models && (
        <section className="bg-white py-20 md:py-28">
          <div className="shell">
            <Reveal>
              <div className="eyebrow text-steel">Models & key specifications</div>
              <h2 className="h-display mt-5 max-w-3xl text-4xl sm:text-5xl">Choose by throughput and differential.</h2>
            </Reveal>
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {category.models.map((model, i) => (
                <Reveal key={model.name} delay={(i % 2) * 100} className={`flex flex-col border border-line bg-paper ${model.image ? 'lg:row-span-2' : ''}`}>
                  {model.image && (
                    <div className="grid place-items-center border-b border-line bg-white p-8">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={model.image} alt={model.name} loading="lazy" className="h-64 w-auto object-contain" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-heading text-2xl font-semibold tracking-[-0.02em]">{model.name}</h3>
                      {model.tag && <span className="eyebrow shrink-0 bg-ink px-2.5 py-1.5 text-[10px] text-signal">{model.tag}</span>}
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {model.specs.map((s) => (
                        <li key={s} className="flex gap-3 text-[15px] leading-snug text-ink/85"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-signal" />{s}</li>
                      ))}
                    </ul>
                    <Link href={`/contact?interest=${encodeURIComponent(model.name)}`} className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold underline decoration-signal decoration-2 underline-offset-4">
                      Ask for price and documents <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
            {(category.alsoAvailable || category.note) && (
              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                {category.alsoAvailable && (
                  <Reveal className="bg-ink p-8 text-white">
                    <div className="eyebrow text-signal">Also available</div>
                    <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {category.alsoAvailable.map((a) => <li key={a} className="text-[15px] text-white/80">{a}</li>)}
                    </ul>
                  </Reveal>
                )}
                {category.note && (
                  <Reveal className="flex gap-4 border border-signal/60 bg-signal/10 p-8" delay={100}>
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-signal-deep" />
                    <p className="leading-relaxed">{category.note}</p>
                  </Reveal>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Media */}
      {category.media && category.media.length > 0 && (
        <section className="bg-ink py-20 text-white md:py-28">
          <div className="shell">
            <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="eyebrow text-signal">From our factory visits</div>
                <h2 className="h-display mt-5 text-4xl sm:text-5xl">Seen in person.</h2>
              </div>
              <p className="max-w-md text-white/60">Photos and video from our own inspections. Manufacturer branding has been removed.</p>
            </Reveal>
            <MediaCarousel items={category.media} />
          </div>
        </section>
      )}

      {/* Checks */}
      {category.checks.length > 0 && (
        <section id="checks" className="scroll-mt-24 bg-paper py-20 md:py-28">
          <div className="shell grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <ShieldCheck className="h-10 w-10 text-signal-deep" />
              <h2 className="h-display mt-6 text-4xl sm:text-5xl">What we check before it ships.</h2>
              <p className="mt-5 leading-relaxed text-steel">Every order is checked against the signed technical agreement. Findings come to you as photos, video and a written report before balance payment.</p>
            </Reveal>
            <ol className="lg:col-span-7 lg:col-start-6">
              {category.checks.map((c, i) => (
                <Reveal as="li" key={c} delay={i * 50} className="flex gap-6 border-t border-line py-6 last:border-b">
                  <span className="font-heading text-2xl font-semibold text-ink/25">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-lg leading-snug">{c}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {guides.some((g) => g.related.some((r) => r.href === `/equipment/${category.slug}`)) && (
        <section className="border-t border-line bg-paper py-14">
          <div className="shell">
            <div className="eyebrow text-steel">Buyer guide</div>
            <ul className="mt-4 space-y-3">
              {guides
                .filter((g) => g.related.some((r) => r.href === `/equipment/${category.slug}`))
                .map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`} className="font-heading text-2xl font-semibold tracking-[-0.02em] underline decoration-line underline-offset-4 hover:text-signal-deep">{g.title}</Link>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      )}

      <FaqSection
        faqs={categoryFaqs[category.slug] || []}
        title={`${category.name}: buyer questions.`}
        intro="Straight answers on buying this equipment from China. Anything specific to your project, ask us directly."
      />

      {/* Admin-managed items */}
      {(adminMachines.length > 0 || products.length > 0) && (
        <section className="border-t border-line bg-paper-2 py-20 md:py-28">
          <div className="shell">
            <h2 className="h-display text-4xl sm:text-5xl">Available models</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((p: any) => (
                <Link key={p._id} href={`/products/${p.slug}`} className="group flex flex-col border border-line bg-paper">
                  <div className="aspect-[4/3] overflow-hidden bg-ink">
                    {p.images?.[0]?.url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.images[0].url} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-semibold group-hover:text-signal-deep">{p.title}</h3>
                    <p className="mt-2 text-sm text-steel">{p.shortDesc}</p>
                  </div>
                </Link>
              ))}
              {adminMachines.map((m) => (
                <div key={m.id || m.name} className="border border-line bg-paper p-6">
                  <h3 className="font-heading text-xl font-semibold">{m.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{m.overview}</p>
                  {m.outputCapacity && <p className="mt-4 text-sm"><span className="eyebrow text-steel">Capacity</span><br />{m.outputCapacity}</p>}
                  {m.applications && <p className="mt-3 text-sm"><span className="eyebrow text-steel">Applications</span><br />{m.applications}</p>}
                  {m.specifications && <p className="mt-3 whitespace-pre-line text-sm"><span className="eyebrow text-steel">Specifications</span><br />{m.specifications}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Next category */}
      <Link href={`/equipment/${next.slug}`} className="group block border-t border-line bg-paper">
        <div className="shell flex items-center justify-between gap-6 py-14">
          <div>
            <div className="eyebrow text-steel">Next product line</div>
            <div className="mt-3 font-heading text-4xl font-semibold tracking-[-0.03em] transition group-hover:text-signal-deep md:text-6xl">{next.name}</div>
          </div>
          <ArrowUpRight className="h-12 w-12 shrink-0 text-steel transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal-deep" />
        </div>
      </Link>

      <CtaBand email={settings.contactEmail} title={`Planning a ${category.name.toLowerCase().replace(/s$/, '')} project?`} />
    </>
  );
}
