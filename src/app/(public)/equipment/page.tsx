import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import CtaBand from '@/components/site/CtaBand';
import { getPublicSettings, mergeCategories } from '@/lib/public-data';
import { pageMeta } from '@/lib/seo';

export const revalidate = 60;

export const metadata: Metadata = pageMeta({
  title: 'Industrial Machinery from China: Product Lines',
  description: 'Wood pallet machines, roll forming lines, hematology analyzers, pellet plants, poultry equipment, fiber lasers and more, sourced and inspected in China.',
  path: '/equipment',
});

export default async function EquipmentIndex() {
  const settings = await getPublicSettings();
  const categories = mergeCategories(settings);

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Equipment we source, inspect and ship."
        intro="Each line is supplied by manufacturers we have visited. Tell us your output, material and budget, and we will match the machine to the job."
        image="/media/wood-chipper-wide.jpg"
        crumbs={[{ label: 'Products' }]}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-px bg-line md:grid-cols-2">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 100} className="bg-paper">
              <Link href={`/equipment/${c.slug}`} className="group grid h-full gap-6 p-6 sm:grid-cols-[220px_1fr] md:p-8">
                <div className="relative aspect-[4/3] overflow-hidden bg-ink sm:aspect-auto sm:h-full sm:min-h-[200px]">
                  {c.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.image} alt={c.name} loading="lazy" className={`h-full w-full transition duration-700 group-hover:scale-105 ${c.image.includes('hem-') ? 'bg-white object-contain p-4' : 'object-cover'}`} />
                  ) : (
                    <div className="blueprint grid h-full w-full place-items-center">
                      <span className="font-heading text-7xl font-semibold text-white/10">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-steel">{String(i + 1).padStart(2, '0')} · {c.eyebrow || 'Equipment'}</span>
                    <ArrowUpRight className="h-5 w-5 text-steel transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal-deep" />
                  </div>
                  <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-[-0.025em] group-hover:text-signal-deep">{c.name}</h2>
                  <p className="mt-3 leading-relaxed text-steel">{c.short}</p>
                  {c.machines.length > 0 && (
                    <ul className="mt-5 space-y-1.5 text-sm">
                      {c.machines.slice(0, 3).map((m) => (
                        <li key={m} className="flex gap-2.5"><span className="mt-[7px] h-1 w-1 shrink-0 bg-signal" />{m}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand email={settings.contactEmail} title="Can’t see your machine?" body="We source far more than we list. Send us a description, drawing or photo and we will tell you honestly whether we can help." />
    </>
  );
}
