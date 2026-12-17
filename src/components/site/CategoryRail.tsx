'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

export type RailItem = { slug: string; name: string; eyebrow?: string; short: string; image?: string };

export default function CategoryRail({ items }: { items: RailItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = () => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector('article');
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div>
      <div
        ref={ref}
        onScroll={update}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 pl-5 pr-5 sm:pl-8 lg:pl-[max(3rem,calc((100vw-1400px)/2+3rem))]"
      >
        {items.map((item, i) => (
          <article key={item.slug} className="group relative w-[82vw] shrink-0 snap-start sm:w-[420px]">
            <Link href={`/equipment/${item.slug}`} className="block">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06] ${item.image.includes('/hem-') ? 'bg-white object-contain p-10 pb-40' : 'object-cover'}`}
                  />
                ) : (
                  <div className="blueprint flex h-full w-full items-center justify-center">
                    <span className="font-heading text-[10rem] font-semibold leading-none text-white/[0.07]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-90" />
                <div className="absolute left-5 top-5 eyebrow bg-paper px-2.5 py-1.5 text-ink">{String(i + 1).padStart(2, '0')}</div>
                <div className="absolute right-5 top-5 grid h-11 w-11 place-items-center bg-signal text-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  {item.eyebrow && <div className="eyebrow mb-3 text-signal">{item.eyebrow}</div>}
                  <h3 className="font-heading text-3xl font-semibold leading-[1.02] tracking-[-0.03em]">{item.name}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">{item.short}</p>
                </div>
              </div>
            </Link>
          </article>
        ))}
        <div className="w-1 shrink-0" aria-hidden />
      </div>

      <div className="shell mt-10 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-ink/15">
          <div className="absolute left-0 top-[-1px] h-[3px] bg-ink transition-[width] duration-300" style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </div>
        <div className="flex gap-2">
          <button onClick={() => scroll(-1)} disabled={!canPrev} className="grid h-12 w-12 place-items-center border border-ink/20 transition enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-30" aria-label="Previous">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button onClick={() => scroll(1)} disabled={!canNext} className="grid h-12 w-12 place-items-center border border-ink/20 transition enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-30" aria-label="Next">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
