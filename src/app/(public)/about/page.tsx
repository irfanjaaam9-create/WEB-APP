import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Check, X } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import CtaBand from '@/components/site/CtaBand';
import { getPublicSettings } from '@/lib/public-data';
import { pageMeta, webPageSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const revalidate = 60;

export const metadata: Metadata = pageMeta({
  title: 'About Us: Machinery Sourcing Partner in Qingdao, China',
  description: 'MachineGate is a sourcing and export partner based in Qingdao, China, working for overseas machinery buyers.',
  path: '/about',
});

const principles = [
  { t: 'We work for the buyer', d: 'Our job is to get you the right machine at a fair price, built to what was agreed. We tell you when a deal is not right, even if it means no order.' },
  { t: 'We go and look', d: 'Photos from a sales team are not evidence. We visit factories, stand next to the machine during testing and report what we see.' },
  { t: 'We put it in writing', d: 'Specifications, brands, tolerances, payment terms and our own fees are agreed in writing before money moves.' },
  { t: 'We speak both sides', d: 'English with you, Mandarin with the engineers. Technical detail does not get lost between a sales manager and a translation app.' },
];

export default async function AboutPage() {
  const settings = await getPublicSettings();
  return (
    <>
      <JsonLd data={webPageSchema({ type: 'AboutPage', name: 'About MachineGate', description: 'MachineGate is a sourcing and export partner based in Qingdao, China, working for overseas machinery buyers.', path: '/about' })} />
      <PageHero
        eyebrow="About MachineGate"
        title="Your people on the ground in China."
        intro="MachineGate is a sourcing and export partner based in Qingdao, Shandong. We help overseas companies buy industrial machinery and equipment from China with less risk and less guesswork."
        image="/media/inspection-rollers.jpg"
        crumbs={[{ label: 'About' }]}
      />

      <section className="bg-paper py-24 md:py-32">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/inspection-line.jpg" alt="MachineGate team with a buyer during a factory inspection" className="aspect-[4/5] w-full object-cover" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <div className="eyebrow text-steel">What we do</div>
              <p className="mt-6 font-heading text-3xl font-medium leading-[1.2] tracking-[-0.02em] md:text-4xl">
                China builds almost every machine a factory needs. Finding the manufacturer who builds it well, and making sure they deliver what they promised, is the hard part.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 text-lg leading-relaxed text-steel">
                We shortlist manufacturers, compare quotations, negotiate terms and coordinate any customisation your production needs. Then we follow production, attend the test run and supervise loading so the machine that arrives is the machine you paid for.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-steel">
                Our buyers range from first-time importers setting up a single line to distributors who buy every month. Some hand us the whole project. Others just want someone they trust to check a factory before they pay.
              </p>
            </Reveal>
            <Reveal delay={200} className="mt-12 grid gap-px bg-line sm:grid-cols-2">
              <div className="bg-paper p-6">
                <div className="eyebrow text-signal-deep">We are</div>
                <ul className="mt-4 space-y-3 text-[15px]">
                  {['A sourcing and export company', 'Based in Qingdao, near the factories', 'Paid on terms agreed with you in writing', 'English and Mandarin speaking'].map((t) => (
                    <li key={t} className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-deep" />{t}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-paper p-6">
                <div className="eyebrow text-steel">We are not</div>
                <ul className="mt-4 space-y-3 text-[15px] text-steel">
                  {['A factory or a brand', 'A marketplace listing', 'Tied to one manufacturer', 'A replacement for your own judgement'].map((t) => (
                    <li key={t} className="flex gap-3"><X className="mt-0.5 h-4 w-4 shrink-0" />{t}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white md:py-32">
        <div className="shell">
          <Reveal>
            <div className="eyebrow text-signal">How we work</div>
            <h2 className="h-display mt-6 max-w-3xl text-5xl sm:text-6xl">Four principles we do not bend.</h2>
          </Reveal>
          <div className="mt-16 grid gap-px bg-white/10 md:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.t} delay={(i % 2) * 100} className="bg-ink p-8 md:p-12">
                <span className="font-heading text-6xl font-semibold tracking-[-0.05em] text-white/15">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 font-heading text-3xl font-semibold tracking-[-0.02em]">{p.t}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-white/65">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="shell grid gap-6 md:grid-cols-3">
          {[
            ['/media/wood-chipper-inspection.jpg', 'Wood processing'],
            ['/media/inspection-samples.jpg', 'Roll forming'],
            ['/media/poultry-layer-house.jpg', 'Poultry equipment'],
          ].map(([src, cap], i) => (
            <Reveal key={src} delay={i * 100}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={cap} className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <div className="eyebrow mt-4 text-steel">{cap}</div>
            </Reveal>
          ))}
        </div>
        <div className="shell mt-14">
          <Link href="/equipment" className="btn-outline">See what we supply <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <CtaBand email={settings.contactEmail} />
    </>
  );
}
