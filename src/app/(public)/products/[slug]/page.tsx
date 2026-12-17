import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, FileText } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import { getProductBySlug, getPublicSettings, specsToEntries } from '@/lib/public-data';
import { getCategory } from '@/lib/catalog';
import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbSchema, pageMeta, snippet } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { robots: { index: false } };
  const category = getCategory(product.category);
  return pageMeta({
    title: product.title,
    description: snippet(product.shortDesc || product.description || `${product.title}${category ? `, ${category.name.toLowerCase()}` : ''} sourced and inspected in China by MachineGate.`),
    path: `/products/${product.slug}`,
    image: product.images?.[0]?.url,
  });
}

export const revalidate = 60;

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const settings = await getPublicSettings();
  const category = getCategory(product.category);
  const specs = specsToEntries(product.specifications);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/equipment' },
          ...(category ? [{ name: category.name, path: `/equipment/${category.slug}` }] : []),
          { name: product.title, path: `/products/${product.slug}` },
        ])}
      />
      <PageHero
        eyebrow={category?.name || product.category}
        title={product.title}
        intro={product.shortDesc}
        image={product.images?.[0]?.url}
        crumbs={[{ label: 'Products', href: '/equipment' }, ...(category ? [{ label: category.name, href: `/equipment/${category.slug}` }] : []), { label: product.title }]}
      >
        <div className="flex flex-wrap gap-4">
          <Link href={`/contact?product=${encodeURIComponent(product.title)}`} className="btn-secondary">Request a quotation <ArrowRight className="h-4 w-4" /></Link>
          {product.brochureUrl && <a href={product.brochureUrl} target="_blank" rel="noreferrer" className="btn-ghost-light"><FileText className="h-4 w-4" /> Brochure</a>}
        </div>
      </PageHero>
      <section className="bg-paper py-20">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="grid gap-4 lg:col-span-7">
            {(product.images || []).map((img: any) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={img.url} src={img.url} alt={product.title} className="w-full object-cover" loading="lazy" />
            ))}
          </div>
          <div className="lg:col-span-5">
            {product.features?.length > 0 && (
              <>
                <div className="eyebrow text-steel">Features</div>
                <ul className="mt-5 space-y-3">
                  {product.features.map((f: string) => <li key={f} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" />{f}</li>)}
                </ul>
              </>
            )}
            {specs.length > 0 && (
              <>
                <div className="eyebrow mt-12 text-steel">Specifications</div>
                <dl className="mt-5 border-t border-line">
                  {specs.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-2 gap-4 border-b border-line py-3 text-[15px]">
                      <dt className="text-steel">{k}</dt>
                      <dd className="font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </div>
        </div>
      </section>
      <CtaBand email={settings.contactEmail} />
    </>
  );
}
