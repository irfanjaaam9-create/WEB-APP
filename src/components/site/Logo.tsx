import Link from 'next/link';

const NAVY = '#133B5C';
const ORANGE = '#F05A1A';

/**
 * MachineGate mark: an M whose middle is a check mark, for "inspected and approved".
 * The two legs take the tone (navy on light, white on dark); the check is always orange.
 * Drawn as plain shapes on a 100 grid so it needs no clip ids and stays crisp as a favicon.
 */
export const MARK_PATHS = {
  legs: ['M6.25 12H21.75V90H6.25Z', 'M78.25 12H93.75V90H78.25Z'],
  check: ['M17.16 12H21.9L51.55 58.86 38.45 67.14 7.45 18.14Z', 'M30.94 65.17 43.06 74.83 93.13 12H73.31Z'],
};

export function LogoMark({ tone = 'navy', className = '' }: { tone?: 'navy' | 'white'; className?: string }) {
  const legs = tone === 'white' ? '#ffffff' : NAVY;
  return (
    <svg viewBox="0 6 100 90" className={className} aria-hidden>
      {MARK_PATHS.legs.map((d) => (
        <path key={d} d={d} fill={legs} />
      ))}
      {MARK_PATHS.check.map((d) => (
        <path key={d} d={d} fill={ORANGE} />
      ))}
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="MachineGate home">
      <LogoMark tone={light ? 'white' : 'navy'} className="h-9 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[21px] font-bold tracking-[-0.035em]" style={{ fontStretch: '92%' }}>
          <span className={light ? 'text-white' : 'text-[#133B5C]'}>Machine</span>
          <span className="text-signal">Gate</span>
        </span>
        <span className={`mt-1 font-mono text-[8.5px] uppercase tracking-[0.2em] ${light ? 'text-white/60' : 'text-steel'}`}>
          China machinery sourcing &amp; export
        </span>
      </span>
    </Link>
  );
}
