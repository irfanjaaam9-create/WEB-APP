import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Minus } from 'lucide-react';
import HeroSlider, { type HeroSlide } from '@/components/site/HeroSlider';
import CategoryRail from '@/components/site/CategoryRail';
import MediaCarousel from '@/components/site/MediaCarousel';
import Marquee from '@/components/site/Marquee';
import Reveal from '@/components/site/Reveal';
import SectionHead from '@/components/site/SectionHead';
import CtaBand from '@/components/site/CtaBand';
import OptimizedImg from '@/components/site/OptimizedImg';
import LazyVideo from '@/components/site/LazyVideo';
import { getPublicSettings, getPublishedCases, mergeCategories } from '@/lib/public-data';
import { getCategory, services } from '@/lib/catalog';
import type { Metadata } from 'next';
import { faqSchema, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'China Machinery Sourcing & Export Partner',
    description:
      'Buy industrial machinery from China with a partner on the ground in Qingdao. We find the right manufacturer, negotiate, inspect your machine in person and ship it worldwide.',
    path: '/',
  }),
  title: { absolute: 'MachineGate | China Machinery Sourcing & Export Partner' },
};

export const revalidate = 60;

const heroSlides: HeroSlide[] = [
  {
    label: 'On the factory floor',
    title: 'Your team on the factory floor in China.',
    subtitle:
      'We find the right manufacturer, negotiate the deal, inspect your machine in person and ship it to you. One partner in Qingdao, from first enquiry to container loading.',
    image: '/media/inspection-line.jpg',
    href: '/about',
    cta: 'How we work',
  },
  {
    label: 'Wood pallet machines',
    title: 'Wood processing lines, checked before they ship.',
    subtitle: 'Pallet nailing, block cutting, chippers and multi-blade saws, sized to your timber and daily output.',
    image: '/media/wood-chipper-inspection.jpg',
    href: '/equipment/wood-pallet-machines',
    cta: 'Wood pallet machines',
  },
  {
    label: 'Roll forming',
    title: 'Roll forming lines, tested with real coil.',
    subtitle: 'Roofing sheet, step tile, purlin and deck lines built to your profile drawing, measured on the floor before balance payment.',
    video: '/media/roll-forming-floor.mp4',
    poster: '/media/roll-forming-floor-poster.jpg',
    href: '/equipment/roll-forming',
    cta: 'Roll forming machines',
  },
  {
    label: 'Pellet plants',
    title: 'Complete pellet plants, planned around your material.',
    subtitle: 'Crushing, drying, pelletising, cooling and bagging, laid out for your building and your raw material moisture.',
    video: '/media/pellet-mill-inspection.mp4',
    poster: '/media/pellet-mill-inspection-poster.jpg',
    href: '/equipment/biomass-pellet-lines',
    cta: 'Pellet lines',
  },
  {
    label: 'Poultry equipment',
    title: 'Poultry houses, equipped end to end.',
    subtitle: 'Layer, broiler and duck cage systems with feeding, drinking, manure removal and climate control.',
    image: '/media/poultry-layer-house.jpg',
    href: '/equipment/poultry-equipment',
    cta: 'Poultry equipment',
  },
];

const facts = [
  { k: 'Base', v: 'Qingdao, Shandong', d: 'A port city at the centre of China’s machinery belt.' },
  { k: 'Languages', v: 'English · 中文', d: 'Your specification explained to engineers in their language.' },
  { k: 'Inspection', v: 'Before balance', d: 'We check your machine in person before you release final payment.' },
  { k: 'Shipping', v: 'Worldwide', d: 'Packing, loading and export documents handled from China.' },
];

const steps = [
  { t: 'Brief', d: 'You tell us what you need to produce, your budget, power supply and timeline. We ask the questions a factory will not.' },
  { t: 'Shortlist', d: 'We approach several suitable manufacturers, compare quotations line by line and flag specification gaps.' },
  { t: 'Verify & negotiate', d: 'We visit the factory, confirm it really builds your machine and negotiate price, terms and the technical agreement.' },
  { t: 'Production follow-up', d: 'Photos and video at agreed milestones, so delays and shortcuts surface early instead of at shipment.' },
  { t: 'Inspection & test run', d: 'We run or attend the acceptance test on your behalf, live on video, before you pay the balance.' },
  { t: 'Loading & export', d: 'Packing, lashing and container loading supervised. Export documents checked before the ship sails.' },
];

const comparison = [
  ['Factory checked in person before you pay', false, true],
  ['Specification translated and agreed in writing', false, true],
  ['Several manufacturers compared for you', false, true],
  ['Test run witnessed before balance payment', false, true],
  ['Container loading supervised', false, true],
  ['One English-speaking contact for the whole project', false, true],
] as const;

const defaultFaqs = [
  {
    question: 'Are you a factory?',
    answer:
      'No. MachineGate is a sourcing and export company based in Qingdao. We work with vetted Chinese manufacturers and act as your team on the ground: finding the right factory, negotiating, checking quality and handling export.',
  },
  {
    question: 'How do you charge?',
    answer:
      'It depends on the project. For complete machine supply we quote a delivered price that includes our service. For inspection-only work we charge a fixed fee. Either way, costs are agreed in writing before any work starts.',
  },
  {
    question: 'Can I visit the factory myself?',
    answer:
      'Yes, and we encourage it. We arrange the visit, accompany you, translate and make sure the meeting covers the technical points that matter. If you cannot travel, we go for you and send photos, video and a written report.',
  },
  {
    question: 'Which countries do you ship to?',
    answer:
      'Anywhere a container can go. We regularly work with buyers in Australia, North America, Europe, the Middle East, Africa and South Asia, and we set voltage, plugs and documentation for your country.',
  },
  {
    question: 'What if the machine does not match the agreement?',
    answer:
      'That is exactly what our inspection is for. Problems found before balance payment are fixed by the factory before shipment. We document everything against the signed technical agreement so there is no argument about what was promised.',
  },
];

export default async function HomePage() {
  const settings = await getPublicSettings();
  const categories = mergeCategories(settings);
  const cases = await getPublishedCases(3);
  const faqs = settings.faqs.length ? settings.faqs : defaultFaqs;

  const wood = getCategory('wood-pallet-machines')!;
  const roll = getCategory('roll-forming')!;
  const hem = getCategory('hematology-analyzers')!;

  const slides: HeroSlide[] = [
    ...heroSlides,
    // Slides added in the admin panel follow the curated ones. A slide whose title is only the
    // brand name says nothing to a buyer, so it is left out; give it a descriptive title to show it.
    ...settings.heroSlides
      .filter((s) => s.imageUrl && s.title.trim() && !/^machine\s*gate$/i.test(s.title.trim()))
      .map((s) => ({ label: s.title.slice(0, 28), title: s.title, subtitle: s.subtitle, image: s.imageUrl, href: s.ctaLink, cta: s.ctaText })),
  ];

  return (
    <>
      <HeroSlider slides={slides} primaryCta={{ href: '/contact', label: 'Send your requirements' }} />

      {/* Facts */}
      <section className="border-b border-line bg-paper">
        <div className="shell grid grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.k} delay={i * 80} className={`border-line py-10 pr-6 ${i > 0 ? 'lg:border-l lg:pl-8' : ''} ${i % 2 ? 'border-l pl-6' : ''}`}>
              <div className="eyebrow text-steel">{f.k}</div>
              <div className="mt-3 font-heading text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{f.v}</div>
              <p className="mt-2 text-sm leading-relaxed text-steel">{f.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Intro statement */}
      <section className="bg-paper py-24 md:py-36">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="eyebrow flex items-center gap-3 text-steel">
              <span className="text-signal">01</span><span className="h-px w-8 bg-ink/30" /> Who we are
            </div>
          </Reveal>
          <div className="lg:col-span-8">
            <Reveal>
              <p className="font-heading text-3xl font-medium leading-[1.15] tracking-[-0.025em] sm:text-4xl lg:text-[3.25rem]">
                Buying machinery from China is easy. <span className="text-steel">Buying the right machine, from a real factory, built to what you were promised,</span> is where buyers lose money. That gap is our job.
              </p>
            </Reveal>
            <Reveal delay={150} className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                ['Source', 'We shortlist manufacturers that actually build your machine, not traders reselling it.'],
                ['Verify', 'We stand next to your machine during the test run and report what we see, good or bad.'],
                ['Ship', 'We supervise packing and loading and check the export paperwork before it sails.'],
              ].map(([t, d]) => (
                <div key={t} className="border-t-2 border-ink pt-5">
                  <div className="font-heading text-xl font-semibold">{t}</div>
                  <p className="mt-2 text-[15px] leading-relaxed text-steel">{d}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee items={categories.map((c) => c.name)} dark />

      {/* Featured product lines */}
      <section className="bg-paper py-24 md:py-36">
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="Featured product lines"
            title={<>Three lines our buyers ask for most.</>}
            intro="Every line below has been inspected by our team in person. Photos and video on this site are from our own factory visits with buyers."
          />
        </div>

        {/* Wood */}
        <FeatureRow
          n="01"
          category={wood}
          media={
            <div className="grid h-full grid-cols-5 gap-3">
              <div className="relative col-span-3 h-full min-h-[420px]">
                <OptimizedImg src="/media/wood-chipper-inspection.jpg" alt="Wood chipper inspection" sizes="(min-width: 1024px) 420px, 60vw" className="object-cover" />
              </div>
              <div className="col-span-2 grid gap-3">
                <div className="relative h-full min-h-[200px]">
                  <OptimizedImg src="/media/drum-chipper-inspection.jpg" alt="Drum chipper check" sizes="(min-width: 1024px) 280px, 40vw" className="object-cover" />
                </div>
                <div className="relative h-full min-h-[200px]">
                  <OptimizedImg src="/media/wood-chipper-wide.jpg" alt="Wood processing machines on the factory floor" sizes="(min-width: 1024px) 280px, 40vw" className="object-cover" />
                </div>
              </div>
            </div>
          }
        />

        {/* Roll forming */}
        <FeatureRow
          n="02"
          reverse
          category={roll}
          media={
            <div className="relative h-full min-h-[460px] overflow-hidden bg-ink">
              <LazyVideo src="/media/roll-forming-inspection.mp4" poster="/media/roll-forming-inspection-poster.jpg" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute bottom-4 left-4 eyebrow bg-ink/70 px-3 py-2 text-white backdrop-blur">● Live footage · hydraulic cut check</div>
            </div>
          }
        />

        {/* Hematology */}
        <FeatureRow
          n="03"
          category={hem}
          media={
            <div className="relative grid h-full min-h-[460px] grid-cols-2 items-end gap-4 bg-white p-8 md:p-12">
              <div className="absolute left-6 top-6 eyebrow text-steel">Laboratory & IVD</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/hem-5part.jpg" alt="5-part differential hematology analyzer" className="mx-auto max-h-[340px] w-auto object-contain" loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/hem-3part.jpg" alt="3-part differential hematology analyzer" className="mx-auto max-h-[300px] w-auto object-contain" loading="lazy" />
              <div className="col-span-2 grid grid-cols-3 border-t border-line pt-5 text-center">
                {[
                  ['5-part', 'WBC differential'],
                  ['29', 'parameters'],
                  ['60–70', 'samples / hour'],
                ].map(([a, b]) => (
                  <div key={b}>
                    <div className="font-heading text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{a}</div>
                    <div className="eyebrow mt-1 text-[10px] text-steel">{b}</div>
                  </div>
                ))}
              </div>
            </div>
          }
        />
      </section>

      {/* All categories rail */}
      <section className="overflow-hidden border-t border-line bg-paper-2 py-24 md:py-32">
        <div className="shell mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="eyebrow flex items-center gap-3 text-steel"><span className="text-signal">03</span><span className="h-px w-8 bg-ink/30" /> Everything we supply</div>
            <h2 className="h-display mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">If it is built in China, we can find it, check it and ship it.</h2>
          </div>
          <Link href="/equipment" className="btn-outline shrink-0">All products <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <CategoryRail items={categories.map(({ slug, name, eyebrow, short, image }) => ({ slug, name, eyebrow, short, image }))} />
      </section>

      {/* Process */}
      <section id="process" className="scroll-mt-24 bg-ink py-24 text-white md:py-36">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-36">
              <div className="eyebrow flex items-center gap-3 text-white/55"><span className="text-signal">04</span><span className="h-px w-8 bg-white/30" /> How we work</div>
              <h2 className="h-display mt-6 text-5xl sm:text-6xl">Six steps from enquiry to container.</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/65">
                You can hand us the whole project or just the steps you need. Already found a supplier? Start at step three.
              </p>
              <Link href="/contact" className="btn-secondary mt-10">Start with a brief <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} className="group grid grid-cols-[auto_1fr] gap-x-8 border-t border-white/12 py-9 last:border-b" delay={i * 60}>
                <span className="font-heading text-5xl font-semibold leading-none tracking-[-0.04em] text-white/20 transition-colors duration-500 group-hover:text-signal md:text-6xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-heading text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{s.t}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-white/65">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Field footage */}
      <section className="bg-ink pb-24 text-white md:pb-36">
        <div className="shell">
          <div className="mb-12 grid gap-6 border-t border-white/12 pt-16 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="eyebrow text-white/55"><span className="text-signal">05</span> &nbsp;From our factory visits</div>
              <h2 className="h-display mt-6 text-4xl sm:text-5xl lg:text-6xl">On the floor, not on a screen.</h2>
            </div>
            <p className="text-lg leading-relaxed text-white/65 lg:col-span-5">
              Real visits with real buyers. We test, measure and ask the awkward questions so you do not find out after the container arrives.
            </p>
          </div>
          <MediaCarousel
            items={[
              { type: 'video', src: '/media/excavator-test-drive.mp4', poster: '/media/excavator-test-drive-poster.jpg', caption: 'A visiting buyer test-drives a mini excavator at the factory' },
              { type: 'image', src: '/media/buyers-office-visit.jpg', caption: 'Overseas buyers on a factory visit in China', position: '50% 28%' },
              { type: 'video', src: '/media/excavator-showroom-visit.mp4', poster: '/media/excavator-showroom-visit-poster.jpg', caption: 'Walking a mini excavator showroom with overseas buyers' },
              { type: 'image', src: '/media/buyers-excavator-floor.jpg', caption: 'Going over a mini excavator with buyers on the factory floor', position: '50% 80%' },
              { type: 'video', src: '/media/roll-forming-floor.mp4', poster: '/media/roll-forming-floor-poster.jpg', caption: 'Walking a roll forming plant with an overseas buyer' },
              { type: 'image', src: '/media/inspection-samples.jpg', caption: 'Profile samples checked against the buyer’s drawing' },
              { type: 'video', src: '/media/pellet-mill-inspection.mp4', poster: '/media/pellet-mill-inspection-poster.jpg', caption: 'Ring-die pellet mill inspection' },
              { type: 'image', src: '/media/drum-chipper-inspection.jpg', caption: 'Drum chipper check before packing' },
              { type: 'video', src: '/media/laser-factory-walk.mp4', poster: '/media/laser-factory-walk-poster.jpg', caption: 'Fiber laser factory visit' },
              { type: 'image', src: '/media/inspection-rollers.jpg', caption: 'Forming rollers inspected station by station' },
              { type: 'video', src: '/media/pellets-conveyor.mp4', poster: '/media/pellets-conveyor-poster.jpg', caption: 'Finished pellets on the cooling conveyor' },
            ]}
          />
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-paper py-24 md:py-36">
        <div className="shell">
          <SectionHead index="06" eyebrow="Why buyers use us" title="The difference between a listing and a partner." />
          <Reveal className="mt-16 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th className="py-5 pr-6 eyebrow font-medium text-steel">What you get</th>
                  <th className="w-48 px-6 py-5 text-center font-heading text-lg font-semibold text-steel">Buying direct online</th>
                  <th className="w-48 bg-ink px-6 py-5 text-center font-heading text-lg font-semibold text-white">With MachineGate</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([label, a, b]) => (
                  <tr key={label} className="border-b border-line">
                    <td className="py-5 pr-6 text-lg font-medium">{label}</td>
                    <td className="px-6 py-5 text-center">{a ? <Check className="mx-auto h-5 w-5" /> : <Minus className="mx-auto h-5 w-5 text-steel/50" />}</td>
                    <td className="bg-ink px-6 py-5 text-center text-signal">{b ? <Check className="mx-auto h-6 w-6" strokeWidth={2.5} /> : null}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-line bg-paper py-24 md:py-32">
        <div className="shell">
          <SectionHead
            index="07"
            eyebrow="Already have a supplier?"
            title="Buyer protection services."
            intro="Use these on their own when you have found a factory yourself and want someone on the ground before you pay."
          />
          <div className="mt-16 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70} className="border-b border-r border-line">
                <Link href={`/${s.slug}`} className="group flex h-full flex-col justify-between gap-12 p-7 transition-colors duration-500 hover:bg-ink hover:text-white">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-steel group-hover:text-white/50">{String(i + 1).padStart(2, '0')}</span>
                    <ArrowUpRight className="h-5 w-5 text-steel transition group-hover:text-signal" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-semibold leading-tight tracking-[-0.02em]">{s.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-steel group-hover:text-white/65">{s.short}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cases (only when published in admin) */}
      {cases.length > 0 && (
        <section className="border-t border-line bg-paper-2 py-24 md:py-32">
          <div className="shell">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="h-display text-4xl sm:text-5xl lg:text-6xl">Recent projects</h2>
              <Link href="/cases" className="btn-outline">All projects <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {cases.map((c: any, i: number) => (
                <Reveal key={c._id} delay={i * 90}>
                  <Link href={`/cases/${c.slug}`} className="group block">
                    <div className="aspect-[4/3] overflow-hidden bg-ink">
                      {c.images?.[0]?.url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.images[0].url} alt={c.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                      )}
                    </div>
                    <div className="eyebrow mt-5 text-steel">{c.location}</div>
                    <h3 className="mt-2 font-heading text-2xl font-semibold leading-tight tracking-[-0.02em] group-hover:text-signal-deep">{c.title}</h3>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="border-t border-line bg-paper py-24 md:py-32">
        <JsonLd data={faqSchema(faqs)} />
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="eyebrow flex items-center gap-3 text-steel"><span className="text-signal">08</span><span className="h-px w-8 bg-ink/30" /> Questions</div>
            <h2 className="h-display mt-6 text-4xl sm:text-5xl">What buyers ask before they order.</h2>
          </div>
          <div className="lg:col-span-8">
            {faqs.map((f, i) => (
              <details key={f.question} className="group border-t border-line last:border-b" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-7 font-heading text-xl font-semibold tracking-[-0.015em] md:text-2xl [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center border border-ink/20 text-lg transition group-open:border-signal group-open:bg-signal"><span className="transition-transform duration-300 group-open:rotate-45">+</span></span>
                </summary>
                <p className="max-w-3xl pb-8 text-lg leading-relaxed text-steel">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand email={settings.contactEmail} />
    </>
  );
}

function FeatureRow({
  n,
  category,
  media,
  reverse = false,
}: {
  n: string;
  category: NonNullable<ReturnType<typeof getCategory>>;
  media: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className="shell mt-24 md:mt-32">
      <div className={`grid items-stretch gap-10 lg:grid-cols-12 lg:gap-16 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <Reveal className="lg:col-span-7">{media}</Reveal>
        <Reveal className="flex flex-col justify-center lg:col-span-5" delay={120}>
          <div className="flex items-baseline gap-4">
            <span className="font-heading text-6xl font-semibold leading-none tracking-[-0.05em] text-signal">{n}</span>
            <span className="eyebrow text-steel">{category.eyebrow}</span>
          </div>
          <h3 className="h-display mt-6 text-4xl sm:text-5xl">{category.name}</h3>
          <p className="mt-6 text-lg leading-relaxed text-steel">{category.overview}</p>
          <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {category.machines.slice(0, 6).map((m) => (
              <li key={m} className="flex gap-3 text-[15px] leading-snug">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-signal" />
                {m}
              </li>
            ))}
          </ul>
          <Link href={`/equipment/${category.slug}`} className="btn-primary mt-10 self-start">
            Explore {category.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
