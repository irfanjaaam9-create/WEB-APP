'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export type HeroSlide = {
  label: string;
  title: string;
  subtitle?: string;
  image?: string;
  video?: string;
  poster?: string;
  href?: string;
  cta?: string;
};

const DURATION = 7000;

export default function HeroSlider({ slides, primaryCta }: { slides: HeroSlide[]; primaryCta: { href: string; label: string } }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    const t = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(t);
  }, [index, paused, count, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(index + 1);
      if (e.key === 'ArrowLeft') go(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, go]);

  const slide = slides[index];

  return (
    <section
      className="grain relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
      aria-roledescription="carousel"
    >
      {slides.map((s, i) => (
        <div
          key={s.label}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={i !== index}
        >
          {s.video ? (
            <video
              className="h-full w-full object-cover"
              src={s.video}
              poster={s.poster}
              muted
              loop
              playsInline
              autoPlay
              preload={i === 0 ? 'auto' : 'none'}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={s.image}
              alt=""
              className={`h-full w-full object-cover ${i === index ? 'animate-kenburns' : ''}`}
              fetchPriority={i === 0 ? 'high' : 'low'}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          )}
        </div>
      ))}

      {/* Readability gradients */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

      <div className="shell relative flex h-full flex-col justify-end pb-36 pt-32 md:pb-44">
        <div className="max-w-4xl">
          <div key={`label-${index}`} className="eyebrow mb-6 flex items-center gap-3 text-signal animate-[fadeUp_0.8s_ease-out_both]">
            <span className="tabular-nums">{String(index + 1).padStart(2, '0')}</span>
            <span className="h-px w-10 bg-signal/60" />
            <span>{slide.label}</span>
          </div>
          <h1
            key={`title-${index}`}
            className="h-display text-[2.75rem] sm:text-6xl lg:text-[5.5rem] animate-[fadeUp_0.9s_0.05s_ease-out_both]"
          >
            {slide.title}
          </h1>
          {slide.subtitle && (
            <p key={`sub-${index}`} className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl animate-[fadeUp_0.9s_0.15s_ease-out_both]">
              {slide.subtitle}
            </p>
          )}
          <div key={`cta-${index}`} className="mt-10 flex flex-wrap gap-4 animate-[fadeUp_0.9s_0.25s_ease-out_both]">
            <Link href={primaryCta.href} className="btn-secondary">
              {primaryCta.label} <ArrowRight className="h-4 w-4" />
            </Link>
            {slide.href && (
              <Link href={slide.href} className="btn-ghost-light">
                {slide.cta || 'Learn more'}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Slide index / progress */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-ink/40 backdrop-blur-sm">
        <div className="shell flex items-stretch">
          <div className="hidden flex-1 grid-cols-4 md:grid" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
            {slides.map((s, i) => (
              <button
                key={s.label}
                onClick={() => go(i)}
                className={`group relative py-5 pr-6 text-left transition-colors ${i === index ? 'text-white' : 'text-white/45 hover:text-white/80'}`}
                aria-label={`Show slide ${i + 1}: ${s.label}`}
              >
                <span className="absolute inset-x-0 top-0 h-px bg-white/15" />
                {i === index && (
                  <span
                    key={`bar-${index}-${paused}`}
                    className="absolute left-0 top-0 h-[2px] w-full origin-left bg-signal animate-progress"
                    style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                  />
                )}
                {i < index && <span className="absolute left-0 top-0 h-[2px] w-full bg-white/50" />}
                <span className="eyebrow block text-[10px] opacity-70">{String(i + 1).padStart(2, '0')}</span>
                <span className="mt-1 block text-sm font-medium">{s.label}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 py-4 md:ml-6 md:border-l md:border-white/10 md:pl-6">
            <span className="eyebrow mr-3 tabular-nums text-white/60 md:hidden">
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            <button onClick={() => go(index - 1)} className="grid h-11 w-11 place-items-center border border-white/25 transition hover:border-signal hover:bg-signal hover:text-ink" aria-label="Previous slide">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button onClick={() => go(index + 1)} className="grid h-11 w-11 place-items-center border border-white/25 transition hover:border-signal hover:bg-signal hover:text-ink" aria-label="Next slide">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
