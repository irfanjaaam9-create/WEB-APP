'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import OptimizedImg from './OptimizedImg';

export type CarouselMedia = { type: 'image' | 'video'; src: string; poster?: string; caption: string; /** CSS object-position, e.g. '50% 30%' for portrait shots */ position?: string };

/** Full-width media slider: one large frame, captions, thumbnails. Videos play muted while active. */
export default function MediaCarousel({ items, dark = true }: { items: CarouselMedia[]; dark?: boolean }) {
  const [index, setIndex] = useState(0);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const count = items.length;
  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);
  // Only start playing (and downloading) videos once the carousel is near the viewport.
  const root = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el || inView) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setInView(true);
        io.disconnect();
      }
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => io.disconnect();
  }, [inView, count]);

  useEffect(() => {
    if (!inView) return;
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === index) {
        v.currentTime = 0;
        v.play().catch(() => undefined);
      } else v.pause();
    });
  }, [index, inView]);

  useEffect(() => {
    if (count < 2 || items[index]?.type === 'video') return;
    const t = setTimeout(() => go(index + 1), 6000);
    return () => clearTimeout(t);
  }, [index, count, go, items]);

  if (!count) return null;

  return (
    <div ref={root} className={dark ? 'text-white' : 'text-ink'}>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink md:aspect-[16/8]">
        {items.map((m, i) => (
          <div key={m.src} className={`absolute inset-0 transition-opacity duration-1000 ${i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
            {m.type === 'video' ? (
              <video
                ref={(el) => {
                  videos.current[i] = el;
                }}
                src={m.src}
                poster={m.poster}
                muted
                playsInline
                preload="none"
                onEnded={() => go(index + 1)}
                className="h-full w-full object-cover"
                style={m.position ? { objectPosition: m.position } : undefined}
              />
            ) : (
              <OptimizedImg src={m.src} alt={m.caption} sizes="(min-width: 1400px) 1300px, 100vw" className={`object-cover ${i === index ? 'animate-kenburns' : ''}`} style={m.position ? { objectPosition: m.position } : undefined} />
            )}
          </div>
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/90 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-6 p-5 text-white md:p-8">
          <div>
            <div className="eyebrow text-signal">
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              {items[index].type === 'video' && ' · Video'}
            </div>
            <p className="mt-2 max-w-xl font-heading text-xl font-medium tracking-[-0.02em] md:text-2xl">{items[index].caption}</p>
          </div>
          {count > 1 && (
            <div className="flex shrink-0 gap-2">
              <button onClick={() => go(index - 1)} className="grid h-11 w-11 place-items-center border border-white/30 bg-ink/30 backdrop-blur transition hover:bg-signal hover:text-ink" aria-label="Previous">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button onClick={() => go(index + 1)} className="grid h-11 w-11 place-items-center border border-white/30 bg-ink/30 backdrop-blur transition hover:bg-signal hover:text-ink" aria-label="Next">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
      {count > 1 && (
        <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto">
          {items.map((m, i) => (
            <button
              key={m.src}
              onClick={() => go(i)}
              className={`relative aspect-[4/3] w-28 shrink-0 overflow-hidden transition md:w-36 ${i === index ? 'ring-2 ring-signal' : 'opacity-50 hover:opacity-90'}`}
              aria-label={`Show ${m.caption}`}
            >
              {(m.type === 'video' ? m.poster : m.src) && (
                <OptimizedImg src={(m.type === 'video' ? m.poster : m.src) as string} alt="" sizes="144px" className="object-cover" style={m.position ? { objectPosition: m.position } : undefined} />
              )}
              {m.type === 'video' && (
                <span className="absolute inset-0 grid place-items-center bg-ink/30">
                  <Play className="h-5 w-5 fill-white text-white" />
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
