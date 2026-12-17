import Reveal from './Reveal';

type Props = {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  dark?: boolean;
  className?: string;
};

export default function SectionHead({ index, eyebrow, title, intro, dark = false, className = '' }: Props) {
  return (
    <div className={`grid gap-8 lg:grid-cols-12 ${className}`}>
      <Reveal className="lg:col-span-4">
        <div className={`flex items-center gap-3 eyebrow ${dark ? 'text-white/60' : 'text-steel'}`}>
          {index && <span className="text-signal">{index}</span>}
          <span className={`h-px w-8 ${dark ? 'bg-white/30' : 'bg-ink/30'}`} />
          <span>{eyebrow}</span>
        </div>
      </Reveal>
      <div className="lg:col-span-8">
        <Reveal>
          <h2 className={`h-display text-4xl sm:text-5xl lg:text-6xl ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
        </Reveal>
        {intro && (
          <Reveal delay={120}>
            <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? 'text-white/70' : 'text-steel'}`}>{intro}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
