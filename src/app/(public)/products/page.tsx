import Link from 'next/link';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import { getPublishedProducts } from '@/lib/public-data';
import { pageMeta } from '@/lib/seo';

export const revalidate = 60;
export const metadata: Metadata = pageMeta({ title: 'Machine Models', description: 'Specific machines and configurations MachineGate has supplied or can supply from China on request.', path: '/products' });

export default async function ProductsPage() {
  const products = await getPublishedProducts({}, 120);
  if (!products.length) redirect('/equipment');

  return (
    <>
      <PageHero eyebrow="Models" title="Individual models." intro="Specific machines and configurations we have supplied or can supply on request." crumbs={[{ label: 'Products', href: '/equipment' }, { label: 'Models' }]} />
      <section className="bg-paper py-20">
        <div className="shell grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p: any, i: number) => (
            <Reveal key={p._id} delay={(i % 3) * 80}>
              <Link href={`/products/${p.slug}`} className="group flex h-full flex-col border border-line bg-paper">
                <div className="aspect-[4/3] overflow-hidden bg-ink">
                  {p.images?.[0]?.url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.images[0].url} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  )}
                </div>
                <div className="p-6">
                  <div className="eyebrow text-steel">{p.category}</div>
                  <h2 className="mt-2 font-heading text-xl font-semibold group-hover:text-signal-deep">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{p.shortDesc}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
