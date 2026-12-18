'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, X, Mail, MessageCircle } from 'lucide-react';
import Logo from './Logo';

type NavCategory = { slug: string; name: string; short: string };
type NavService = { slug: string; name: string; short: string };

type Props = {
  categories: NavCategory[];
  services: NavService[];
  email: string;
  whatsapp?: string;
  whatsappHref?: string;
};

// Pages whose first section is light: the header starts solid there.
const SOLID_PATHS = ['/terms', '/privacy-policy'];

export default function SiteHeader({ categories, services, email, whatsapp, whatsappHref }: Props) {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<null | 'products' | 'services'>(null);
  const [mobile, setMobile] = useState(false);

  // The homepage hero is light, so the header starts solid there.
  const knownDark =
    ['/equipment', '/products', '/about', '/contact', '/cases', '/machinery-risk-review', '/factory-verification', '/video-factory-visit', '/production-monitoring', '/fat-support', '/loading-supervision'].some(
      (p) => pathname === p || pathname.startsWith(`${p}/`)
    );
  const solid = scrolled || mobile || !!open || SOLID_PATHS.includes(pathname) || !knownDark;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus when the route changes (adjusting state during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  const linkBase = `relative flex items-center gap-1.5 py-2 text-[14px] font-medium transition-colors ${solid ? 'text-ink/80 hover:text-ink' : 'text-white/85 hover:text-white'}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'bg-paper/95 shadow-[0_1px_0_rgba(14,42,69,0.08)] backdrop-blur-md' : 'bg-transparent'}`}
      onMouseLeave={() => setOpen(null)}
    >
      <div className={`hidden border-b md:block ${solid ? 'border-ink/10' : 'border-white/10'}`}>
        <div className={`shell flex h-9 items-center justify-between eyebrow text-[10px] ${solid ? 'text-steel' : 'text-white/55'}`}>
          <span>36.07° N · 120.38° E — Qingdao, Shandong, China</span>
          <div className="flex items-center gap-6">
            <span>English · 中文</span>
            {whatsapp && whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-2 normal-case tracking-normal hover:text-signal">
                <MessageCircle className="h-3 w-3" /> WhatsApp {whatsapp}
              </a>
            )}
            <a href={`mailto:${email}`} className="flex items-center gap-2 normal-case tracking-normal hover:text-signal">
              <Mail className="h-3 w-3" /> {email}
            </a>
          </div>
        </div>
      </div>

      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <Logo light={!solid} animate />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          <button className={linkBase} onMouseEnter={() => setOpen('products')} onClick={() => setOpen(open === 'products' ? null : 'products')} aria-expanded={open === 'products'}>
            Products <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open === 'products' ? 'rotate-180' : ''}`} />
          </button>
          <button className={linkBase} onMouseEnter={() => setOpen('services')} onClick={() => setOpen(open === 'services' ? null : 'services')} aria-expanded={open === 'services'}>
            Services <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open === 'services' ? 'rotate-180' : ''}`} />
          </button>
          <Link href="/#process" className={linkBase} onMouseEnter={() => setOpen(null)}>How we work</Link>
          <Link href="/cases" className={linkBase} onMouseEnter={() => setOpen(null)}>Projects</Link>
          <Link href="/guides" className={linkBase} onMouseEnter={() => setOpen(null)}>Guides</Link>
          <Link href="/about" className={linkBase} onMouseEnter={() => setOpen(null)}>About</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className={`hidden sm:inline-flex ${solid ? 'btn-primary' : 'btn-light'} py-3`}>
            Request a quote <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            className={`grid h-11 w-11 place-items-center lg:hidden ${solid ? 'text-ink' : 'text-white'}`}
            onClick={() => setMobile(!mobile)}
            aria-label={mobile ? 'Close menu' : 'Open menu'}
          >
            {mobile ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mega menus */}
      <div className={`absolute inset-x-0 top-full hidden overflow-hidden border-t border-ink/10 bg-paper transition-all duration-500 lg:block ${open ? 'max-h-[560px] opacity-100' : 'pointer-events-none max-h-0 opacity-0'}`}>
        <div className="shell grid grid-cols-12 gap-10 py-10">
          <div className="col-span-3">
            <div className="eyebrow text-steel">{open === 'services' ? 'Buyer protection' : 'What we supply'}</div>
            <p className="mt-4 font-heading text-2xl font-semibold leading-tight tracking-[-0.02em]">
              {open === 'services' ? 'Already found a supplier? We check it before you pay.' : 'Sourced from vetted Chinese manufacturers. Inspected before it ships.'}
            </p>
            <Link href={open === 'services' ? '/machinery-risk-review' : '/equipment'} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4">
              {open === 'services' ? 'Start with a risk review' : 'View all products'} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-1">
            {(open === 'services' ? services.map((s) => ({ href: `/${s.slug}`, name: s.name, short: s.short })) : categories.map((c) => ({ href: `/equipment/${c.slug}`, name: c.name, short: c.short }))).map(
              (item, i) => (
                <Link key={item.href} href={item.href} className="group border-t border-ink/10 py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="eyebrow text-steel">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-heading text-lg font-semibold tracking-[-0.01em] group-hover:text-signal-deep">{item.name}</span>
                  </div>
                  <p className="mt-1 pl-8 text-sm leading-snug text-steel">{item.short}</p>
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-paper transition-transform duration-500 lg:hidden ${mobile ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="shell py-8">
          <div className="eyebrow text-steel">Products</div>
          <ul className="mt-3">
            {categories.map((c) => (
              <li key={c.slug} className="border-b border-ink/10">
                <Link href={`/equipment/${c.slug}`} className="flex items-center justify-between py-3.5 font-heading text-xl font-semibold">
                  {c.name} <ArrowRight className="h-4 w-4 text-steel" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="eyebrow mt-8 text-steel">Services</div>
          <ul className="mt-3">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-ink/10">
                <Link href={`/${s.slug}`} className="block py-3 text-lg font-medium">{s.name}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-2 text-lg font-medium">
            <Link href="/#process">How we work</Link>
            <Link href="/cases">Projects</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/about">About</Link>
          </div>
          <Link href="/contact" className="btn-primary mt-8 w-full">Request a quote <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </header>
  );
}
