import Link from 'next/link';

const INK = '#111111';

/**
 * MachineGate mark: the letters M and G folded into an isometric cube, one colour only.
 * Drawn on an isometric grid (30 degree lines, even stroke widths). It is split into
 * its three strokes (M left, M right, G) so the header can assemble it on load and
 * pull it apart slightly on hover. The pieces meet edge to edge, so at rest it is one shape.
 */
export const MARK_PIECES = [
  'M35.16 26.88 L62.59 11.04 L43.47 -0 L0 25.09 L0 74.91 L10.12 80.74 L10.12 30.94 L43.47 11.69 L52.47 16.88Z',
  'M62.59 11.04 L19.12 36.14 L19.12 85.94 L29.24 91.79 L29.24 41.99 L62.59 22.73 L71.58 27.93 L81.72 22.08Z',
  'M71.59 27.93 L38.24 47.18 L38.24 96.99 L43.47 100 L86.94 74.91 L86.94 41.14 L57.36 58.22 L57.36 69.90 L76.82 58.67 L76.82 69.06 L48.36 85.49 L48.36 53.02 L86.94 30.75 L86.94 25.09 L81.72 22.08 L71.58 27.93Z',
];
export const MARK_VIEWBOX = '0 0 86.94 100';

export function LogoMark({
  tone = 'ink',
  animate = false,
  className = '',
}: {
  tone?: 'ink' | 'white';
  animate?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={`mg-mark ${animate ? 'mg-animate' : ''} overflow-visible ${className}`} aria-hidden>
      {MARK_PIECES.map((d, i) => (
        <path key={i} className={`mg-piece mg-p${i + 1}`} d={d} fill={tone === 'white' ? '#ffffff' : INK} stroke={tone === 'white' ? '#ffffff' : INK} strokeWidth={0.35} />
      ))}
    </svg>
  );
}

export default function Logo({ light = false, animate = false }: { light?: boolean; animate?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="MachineGate home">
      <LogoMark tone={light ? 'white' : 'ink'} animate={animate} className="h-10 w-[35px] shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[21px] font-bold tracking-[-0.035em]" style={{ fontStretch: '92%' }}>
          <span className={light ? 'text-white' : 'text-[#111111]'}>MachineGate</span>
        </span>
        <span className={`mt-1 font-mono text-[8.5px] uppercase tracking-[0.2em] ${light ? 'text-white/60' : 'text-steel'}`}>
          China machinery sourcing &amp; export
        </span>
      </span>
    </Link>
  );
}
