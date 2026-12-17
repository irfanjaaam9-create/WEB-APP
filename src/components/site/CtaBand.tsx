import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function CtaBand({
  title = 'Tell us what you need to produce.',
  body = 'Send a drawing, a photo, a competitor quotation or just a description. We reply within one business day with questions, a shortlist approach and next steps.',
  email,
}: {
  title?: string;
  body?: string;
  email: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-line bg-paper-2 text-ink">
      <div className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8">
          <div className="eyebrow mb-6 text-signal-deep">Start a project</div>
          <h2 className="h-display text-5xl sm:text-6xl lg:text-7xl">{title}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel">{body}</p>
        </Reveal>
        <Reveal className="flex flex-col gap-3 lg:col-span-4 lg:items-end" delay={150}>
          <Link href="/contact" className="btn-secondary w-full justify-between py-5 text-base hover:bg-ink hover:text-white lg:w-auto lg:min-w-[300px]">
            Send your requirements <ArrowRight className="h-5 w-5" />
          </Link>
          <a href={`mailto:${email}`} className="text-sm font-semibold underline decoration-signal decoration-2 underline-offset-4 hover:text-signal-deep">or email {email}</a>
        </Reveal>
      </div>
    </section>
  );
}
