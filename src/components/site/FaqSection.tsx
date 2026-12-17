import JsonLd from '@/components/seo/JsonLd';
import { faqSchema } from '@/lib/seo';
import type { Faq } from '@/lib/faq-content';

/** Visible buyer FAQ plus matching FAQPage structured data (answer engines quote both). */
export default function FaqSection({ faqs, title = 'Questions buyers ask.', intro, className = 'border-t border-line bg-paper' }: { faqs: Faq[]; title?: string; intro?: string; className?: string }) {
  if (!faqs.length) return null;
  return (
    <section className={`${className} py-20 md:py-28`}>
      <JsonLd data={faqSchema(faqs)} />
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="eyebrow text-steel">FAQ</div>
          <h2 className="h-display mt-6 text-4xl sm:text-5xl">{title}</h2>
          {intro && <p className="mt-5 leading-relaxed text-steel">{intro}</p>}
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f, i) => (
            <details key={f.question} className="group border-t border-line last:border-b" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-heading text-xl font-semibold tracking-[-0.015em] [&::-webkit-details-marker]:hidden">
                <h3>{f.question}</h3>
                <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center border border-ink/20 text-lg transition group-open:border-signal group-open:bg-signal"><span className="transition-transform duration-300 group-open:rotate-45">+</span></span>
              </summary>
              <p className="max-w-3xl pb-7 text-lg leading-relaxed text-steel">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
