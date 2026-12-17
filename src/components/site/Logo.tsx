import Link from 'next/link';

const NAVY = '#0E2A47';
const AMBER = '#F2A516';

/**
 * MachineGate mark: a gate built from shipping containers, with the export route
 * running out through it. `tone` sets the container colour for light or dark backgrounds.
 */
export function LogoMark({ tone = 'navy', className = '' }: { tone?: 'navy' | 'white'; className?: string }) {
  const c = tone === 'white' ? '#ffffff' : NAVY;
  const rib = tone === 'white' ? '#0f1418' : '#ffffff';
  const ribs = [11, 18, 25, 32, 39, 46, 53];
  const pillar = (x: number) => (
    <g key={x}>
      <rect x={x} y={25} width={15} height={31} rx={1.5} fill={c} />
      <rect x={x + 4.5} y={28.5} width={1.5} height={24} fill={rib} opacity={0.55} />
      <rect x={x + 9} y={28.5} width={1.5} height={24} fill={rib} opacity={0.55} />
    </g>
  );
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect x={4} y={9} width={56} height={13} rx={1.5} fill={c} />
      {ribs.map((x) => (
        <rect key={x} x={x} y={11.5} width={1.5} height={8} fill={rib} opacity={0.5} />
      ))}
      {pillar(4)}
      {pillar(45)}
      <path d="M22.5 37h9.5v-6.5l10.5 10-10.5 10V44h-9.5z" fill={AMBER} />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="MachineGate home">
      <LogoMark tone={light ? 'white' : 'navy'} className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[21px] font-bold tracking-[-0.035em]" style={{ fontStretch: '92%' }}>
          <span className={light ? 'text-white' : 'text-[#0E2A47]'}>Machine</span>
          <span className="text-signal">Gate</span>
        </span>
        <span className={`mt-1 font-mono text-[8.5px] uppercase tracking-[0.2em] ${light ? 'text-white/60' : 'text-steel'}`}>
          China machinery sourcing &amp; export
        </span>
      </span>
    </Link>
  );
}
