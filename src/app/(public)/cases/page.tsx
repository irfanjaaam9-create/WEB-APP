import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import MediaCarousel from '@/components/site/MediaCarousel';
import CtaBand from '@/components/site/CtaBand';
import { getPublicSettings, getPublishedCases } from '@/lib/public-data';
import { pageMeta } from '@/lib/seo';

export const revalidate = 60;
export const metadata: Metadata = pageMeta({ title: 'Machinery Sourcing & Inspection Projects', description: 'Machinery sourcing, factory inspection and export projects handled by MachineGate for overseas buyers.', path: '/cases' });

export default async function CasesPage() {
  const [settings, cases] = await Promise.all([getPublicSettings(), getPublishedCases()]);
  return (
    <>
      <PageHero eyebrow="Projects" title="Work from the factory floor." intro="Sourcing, inspection and export projects for buyers around the world." image="/media/inspection-line.jpg" crumbs={[{ label: 'Projects' }]} />
      <section className="bg-paper py-20 md:py-28">
        <div className="shell">
          {cases.length > 0 ? (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {cases.map((c: any, i: number) => (
                <Reveal key={c._id} delay={(i % 3) * 90}>
                  <Link href={`/cases/${c.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                      {c.images?.[0]?.url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.images[0].url} alt={c.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                      )}
                      <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center bg-signal opacity-0 transition group-hover:opacity-100"><ArrowUpRight className="h-5 w-5" /></span>
                    </div>
                    <div className="eyebrow mt-5 text-steel">{[c.location, c.productCategory].filter(Boolean).join(' · ')}</div>
                    <h2 className="mt-2 font-heading text-2xl font-semibold leading-tight tracking-[-0.02em] group-hover:text-signal-deep">{c.title}</h2>
                    {c.excerpt && <p className="mt-3 leading-relaxed text-steel">{c.excerpt}</p>}
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <div>
              <Reveal className="mb-10 max-w-2xl">
                <h2 className="h-display text-4xl">Recent factory visits</h2>
                <p className="mt-4 text-lg text-steel">Written case studies are on the way. In the meantime, here is what our inspections look like.</p>
              </Reveal>
              <MediaCarousel
                items={[
                  { type: 'video', src: '/media/excavator-test-drive.mp4', poster: '/media/excavator-test-drive-poster.jpg', caption: 'A visiting buyer test-drives a mini excavator at the factory' },
                  { type: 'image', src: '/media/buyers-office-visit.jpg', caption: 'Overseas buyers on a factory visit in China', position: '50% 28%' },
                  { type: 'video', src: '/media/excavator-showroom-visit.mp4', poster: '/media/excavator-showroom-visit-poster.jpg', caption: 'Walking a mini excavator showroom with overseas buyers' },
                  { type: 'image', src: '/media/buyers-excavator-floor.jpg', caption: 'Going over a mini excavator with buyers on the factory floor', position: '50% 80%' },
                  { type: 'video', src: '/media/roll-forming-floor.mp4', poster: '/media/roll-forming-floor-poster.jpg', caption: 'Roll forming plant visit with an overseas buyer' },
                  { type: 'image', src: '/media/wood-chipper-inspection.jpg', caption: 'Wood chipper inspection' },
                  { type: 'video', src: '/media/pellet-mill-inspection.mp4', poster: '/media/pellet-mill-inspection-poster.jpg', caption: 'Pellet mill inspection' },
                  { type: 'image', src: '/media/inspection-samples.jpg', caption: 'Profile samples checked against the drawing' },
                ]}
              />
            </div>
          )}
        </div>
      </section>
      <CtaBand email={settings.contactEmail} />
    </>
  );
}
