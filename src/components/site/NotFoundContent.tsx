import Link from 'next/link';
import { machineryCategories } from '@/lib/catalog';

/** Helpful 404: sends visitors (and crawlers) to the main product and contact pages. */
export default function NotFoundContent() {
  return (
    <section className="bg-paper py-32 md:py-40">
      <div className="shell max-w-4xl">
        <div className="eyebrow text-steel">Error 404</div>
        <h1 className="h-display mt-6 text-5xl sm:text-6xl">This page isn&apos;t here.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel">
          The link may be old or mistyped. Here are the machinery lines we source and inspect in China, or send us your requirement directly.
        </p>
        <ul className="mt-10 grid gap-px bg-line sm:grid-cols-2">
          {machineryCategories.map((c) => (
            <li key={c.slug} className="bg-paper">
              <Link href={`/equipment/${c.slug}`} className="block p-5 font-heading text-lg font-semibold hover:text-signal-deep">{c.name}</Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="btn-primary">Go to the homepage</Link>
          <Link href="/contact" className="btn-outline">Request a quotation</Link>
        </div>
      </div>
    </section>
  );
}
