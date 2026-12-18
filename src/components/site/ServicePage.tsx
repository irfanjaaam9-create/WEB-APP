import Link from 'next/link';
import { ArrowRight, ArrowUpRight, AlertTriangle, FileCheck } from 'lucide-react';
import PageHero from './PageHero';
import Reveal from './Reveal';
import CtaBand from './CtaBand';
import { serviceContent } from '@/lib/services-content';
import { services } from '@/lib/catalog';
import { getPublicSettings } from '@/lib/public-data';
import FaqSection from './FaqSection';
import { serviceFaqs } from '@/lib/faq-content';
import { guides } from '@/lib/guides';

export default async function ServicePage({ slug }: { slug: keyof typeof serviceContent | string }) {
  const s = serviceContent[slug];
  const settings = await getPublicSettings();
  const others = services.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} intro={s.intro} image={s.image} video={s.video} crumbs={[{ label: 'Services' }, { label: s.name }]}>
        <Link href={`/contact?service=${encodeURIComponent(s.name)}`} className="btn-secondary">{s.cta} <ArrowRight className="h-4 w-4" /></Link>
      </PageHero>

      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="eyebrow text-steel">When to use it</div>
            <ul className="mt-6 space-y-4">
              {s.whenToUse.map((w) => (
                <li key={w} className="flex gap-3 border-t border-line pt-4 text-[17px] leading-snug"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" />{w}</li>
              ))}
            </ul>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <div className="eyebrow text-steel">What is included</div>
            </Reveal>
            <div className="mt-6 grid gap-px bg-line sm:grid-cols-2">
              {s.includes.map((inc, i) => (
                <Reveal key={inc.t} delay={i * 70} className="bg-paper p-7">
                  <div className="eyebrow text-signal-deep">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="mt-3 font-heading text-xl font-semibold tracking-[-0.015em]">{inc.t}</h3>
                  <p className="mt-2 leading-relaxed text-steel">{inc.d}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8 flex gap-4 bg-ink p-7 text-white">
              <FileCheck className="h-6 w-6 shrink-0 text-signal" />
              <div>
                <div className="eyebrow text-white/55">You receive</div>
                <p className="mt-2 text-lg">{s.deliverable}</p>
              </div>
            </Reveal>
            <Reveal className="mt-4 flex gap-4 border border-signal/60 bg-signal/10 p-7" delay={80}>
              <AlertTriangle className="h-6 w-6 shrink-0 text-signal-deep" />
              <div>
                <div className="font-heading text-lg font-semibold">{s.callout.t}</div>
                <p className="mt-1 leading-relaxed text-ink/80">{s.callout.d}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection faqs={serviceFaqs[s.slug] || []} title={`${s.name}: common questions.`} />

      {guides.some((g) => g.related.some((r) => r.href === `/${s.slug}`)) && (
        <section className="border-t border-line bg-paper py-12">
          <div className="shell">
            <div className="eyebrow text-steel">Read next</div>
            {guides
              .filter((g) => g.related.some((r) => r.href === `/${s.slug}`))
              .map((g) => (
                <Link key={g.slug} href={`/guides/${g.slug}`} className="mt-3 block font-heading text-2xl font-semibold tracking-[-0.02em] underline decoration-line underline-offset-4 hover:text-signal-deep">{g.title}</Link>
              ))}
          </div>
        </section>
      )}

      <section className="border-t border-line bg-paper-2 py-16">
        <div className="shell">
          <div className="eyebrow text-steel">Other services</div>
          <div className="mt-6 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/${o.slug}`} className="group flex flex-col justify-between gap-8 bg-paper-2 p-6 transition hover:bg-ink hover:text-white">
                <ArrowUpRight className="h-5 w-5 self-end text-steel group-hover:text-signal" />
                <div>
                  <div className="font-heading text-xl font-semibold">{o.name}</div>
                  <p className="mt-2 text-sm text-steel group-hover:text-white/60">{o.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand email={settings.contactEmail} />
    </>
  );
}
