export default function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`relative overflow-hidden border-y py-6 ${dark ? 'border-white/10 bg-ink text-white' : 'border-line bg-paper text-ink'}`}>
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-12 font-heading text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            <span className={i % 2 ? 'text-outline opacity-60' : ''}>{item}</span>
            <span className="h-2.5 w-2.5 rotate-45 bg-signal" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}
