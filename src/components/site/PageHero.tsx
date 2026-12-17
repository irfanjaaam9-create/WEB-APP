import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: string;
  video?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
};

export default function PageHero({ eyebrow, title, intro, image, video, crumbs = [], children }: Props) {
  return (
    <section className="grain relative overflow-hidden bg-ink text-white">
      {video ? (
        <video src={video} poster={image} muted loop playsInline autoPlay className="absolute inset-0 h-full w-full object-cover opacity-45" />
      ) : image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="absolute inset-0 h-full w-full animate-kenburns object-cover opacity-40" />
      ) : (
        <div className="blueprint absolute inset-0" />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/30" />
      <div className="shell relative pb-20 pt-44 md:pb-28 md:pt-52">
        {crumbs.length > 0 && (
          <nav className="eyebrow mb-10 flex flex-wrap items-center gap-2 text-white/50" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-2">
                <ChevronRight className="h-3 w-3" />
                {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-signal">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <div className="eyebrow mb-6 flex items-center gap-3 text-signal animate-[fadeUp_0.8s_ease-out_both]">
          <span className="h-px w-10 bg-signal/60" /> {eyebrow}
        </div>
        <h1 className="h-display max-w-5xl text-5xl sm:text-6xl lg:text-[5.25rem] animate-[fadeUp_0.9s_0.05s_ease-out_both]">{title}</h1>
        {intro && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl animate-[fadeUp_0.9s_0.15s_ease-out_both]">{intro}</p>}
        {children && <div className="mt-10 animate-[fadeUp_0.9s_0.25s_ease-out_both]">{children}</div>}
      </div>
    </section>
  );
}
