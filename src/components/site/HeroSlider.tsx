'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import OptimizedImg from './OptimizedImg';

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
  // The first slide's text shows at once (no fade-in) so it paints fast for visitors and search engines.
  const [moved, setMoved] = useState(false);
  // Videos start downloading only after the page has loaded, so the poster image is the
  // first thing painted (better LCP on slow mobile connections).
  const [videoReady, setVideoReady] = useState(false);
  useEffect(() => {
    const start = () => setVideoReady(true);
    if (document.readyState === 'complete') {
      const t = setTimeout(start, 300);
      return () => clearTimeout(t);
    }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);
  const touchX = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((next: number) => {
    setMoved(true);
    setIndex(((next % count) + count) % count);
  }, [count]);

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
      className="grain relative w-full overflow-hidden bg-paper text-ink md:h-[100svh] md:min-h-[640px]"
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
      {/* Photo area: a band at the top on phones, full bleed from tablets up */}
      <div className="relative h-[46svh] min-h-[300px] overflow-hidden md:absolute md:inset-0 md:h-auto md:min-h-0">
      {slides.map((s, i) => (
        <div
          key={s.label}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={i !== index}
        >
          {s.video ? (
            <>
            {s.poster && (
              <OptimizedImg src={s.poster} alt="" className="object-cover" eager={i === 0} />
            )}
            <video
              className="relative h-full w-full object-cover"
              src={videoReady && i === index ? s.video : undefined}
              muted
              loop
              playsInline
              autoPlay
              preload={i === index ? 'auto' : 'none'}
            />
            </>
          ) : (
            s.image && (
              <OptimizedImg
                src={s.image}
                alt=""
                className={`object-cover ${i === index ? 'animate-kenburns' : ''}`}
                eager={i === 0}
              />
            )
          )}
        </div>
      ))}

      {/* Light wash behind the text: the photo keeps its own colours on the right */}
      <div className="hero-wash pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/4 bg-gradient-to-t from-paper/50 to-transparent md:block" />
      </div>

      <div className="shell relative -mt-16 flex flex-col justify-end pb-28 md:mt-0 md:h-full md:pb-44 md:pt-32">
        <div className="max-w-4xl">
          <div key={`label-${index}`} className={`eyebrow mb-6 flex items-center gap-3 text-signal-deep${moved ? ' animate-[fadeUp_0.8s_ease-out_both]' : ''}`}>
            <span className="tabular-nums">{String(index + 1).padStart(2, '0')}</span>
            <span className="h-px w-10 bg-signal/60" />
            <span>{slide.label}</span>
          </div>
          <h1
            key={`title-${index}`}
            className={`h-display text-[2.75rem] text-ink sm:text-6xl lg:text-[5.5rem]${moved ? ' animate-[fadeUp_0.9s_0.05s_ease-out_both]' : ''}`}
          >
            {slide.title}
          </h1>
          {slide.subtitle && (
            <p key={`sub-${index}`} className={`mt-5 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg md:mt-7 md:text-xl${moved ? ' animate-[fadeUp_0.9s_0.15s_ease-out_both]' : ''}`}>
              {slide.subtitle}
            </p>
          )}
          <div key={`cta-${index}`} className={`mt-8 flex flex-wrap gap-3 md:mt-10 md:gap-4${moved ? ' animate-[fadeUp_0.9s_0.25s_ease-out_both]' : ''}`}>
            <Link href={primaryCta.href} className="btn-secondary">
              {primaryCta.label} <ArrowRight className="h-4 w-4" />
            </Link>
            {slide.href && (
              <Link href={slide.href} className="btn-outline border-ink/40 bg-white/60 text-ink backdrop-blur-sm">
                {slide.cta || 'Learn more'}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Slide index / progress */}
      <div className="absolute inset-x-0 bottom-0 border-t border-ink/10 bg-white/95 backdrop-blur-sm">
        <div className="shell flex items-stretch">
          <div className="hidden flex-1 grid-cols-4 md:grid" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
            {slides.map((s, i) => (
              <button
                key={s.label}
                onClick={() => go(i)}
                className={`group relative py-5 pr-6 text-left transition-colors ${i === index ? 'text-ink' : 'text-ink/45 hover:text-ink/80'}`}
                aria-label={`Show slide ${i + 1}: ${s.label}`}
              >
                <span className="absolute inset-x-0 top-0 h-px bg-ink/10" />
                {i === index && (
                  <span
                    key={`bar-${index}-${paused}`}
                    className="absolute left-0 top-0 h-[2px] w-full origin-left bg-signal animate-progress"
                    style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                  />
                )}
                {i < index && <span className="absolute left-0 top-0 h-[2px] w-full bg-ink/40" />}
                <span className="eyebrow block text-[10px] opacity-70">{String(i + 1).padStart(2, '0')}</span>
                <span className="mt-1 block text-sm font-medium">{s.label}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 py-4 md:ml-6 md:border-l md:border-ink/10 md:pl-6">
            <span className="eyebrow mr-3 tabular-nums text-ink/60 md:hidden">
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            <button onClick={() => go(index - 1)} className="grid h-11 w-11 place-items-center border border-ink/25 text-ink transition hover:border-signal hover:bg-signal hover:text-white" aria-label="Previous slide">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button onClick={() => go(index + 1)} className="grid h-11 w-11 place-items-center border border-ink/25 text-ink transition hover:border-signal hover:bg-signal hover:text-white" aria-label="Next slide">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
