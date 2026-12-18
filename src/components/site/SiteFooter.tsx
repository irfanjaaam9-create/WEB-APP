import Link from 'next/link';
import Logo from './Logo';
import LinkedInIcon from './LinkedInIcon';
import InstagramIcon from './InstagramIcon';
import type { PublicSettings } from '@/lib/public-data';
import { whatsappHref } from '@/lib/public-data';
import type { MachineryCategory } from '@/lib/catalog';
import { services } from '@/lib/catalog';

export default function SiteFooter({ settings, categories }: { settings: PublicSettings; categories: MachineryCategory[] }) {
  const wa = whatsappHref(settings.whatsapp);
  const policies = settings.policyPages.length
    ? settings.policyPages
    : [
        { title: 'Terms & Conditions', slug: 'terms' },
        { title: 'Privacy Policy', slug: 'privacy-policy' },
      ];

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="shell pt-24">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo light />
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/65">
              A China-based sourcing and export partner. We find the right manufacturer, negotiate on your behalf, check every machine on the factory floor and ship it to you.
            </p>
            <div className="mt-10 space-y-3">
              {settings.contactPhone && (
                <a href={`tel:${settings.contactPhone}`} className="block text-white/70 hover:text-white">{settings.contactPhone}</a>
              )}
              {wa && (
                <a href={wa} target="_blank" rel="noreferrer" className="block text-white/70 hover:text-white">WhatsApp {settings.whatsapp}</a>
              )}
              {settings.wechat && <p className="text-white/70">WeChat {settings.wechat}</p>}
              {(settings.linkedin || settings.instagram) && (
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {settings.linkedin && (
                    <a href={settings.linkedin} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-white/70 hover:text-white">
                      <LinkedInIcon className="h-4 w-4" /> LinkedIn
                    </a>
                  )}
                  {settings.instagram && (
                    <a href={settings.instagram} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-white/70 hover:text-white">
                      <InstagramIcon className="h-4 w-4" /> Instagram
                    </a>
                  )}
                </div>
              )}
              <ul className="space-y-1 pt-2 text-sm text-white/55">
                {[
                  ['Projects', settings.contactEmail],
                  ['General', settings.generalEmail],
                  ['Support', settings.supportEmail],
                  ['Personal', settings.directEmail],
                ].filter(([, a], i, all) => a && all.findIndex(([, b]) => b === a) === i).map(([label, a]) => (
                  <li key={a}><span className="inline-block w-20 text-white/55">{label}</span><a href={`mailto:${a}`} className="hover:text-white">{a}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <div className="eyebrow text-white/45">Products</div>
              <ul className="mt-5 space-y-3 text-[15px] text-white/75">
                {categories.map((c) => (
                  <li key={c.slug}><Link href={`/equipment/${c.slug}`} className="hover:text-signal">{c.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="eyebrow text-white/45">Services</div>
              <ul className="mt-5 space-y-3 text-[15px] text-white/75">
                {services.map((s) => (
                  <li key={s.slug}><Link href={`/${s.slug}`} className="hover:text-signal">{s.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="eyebrow text-white/45">Company</div>
              <ul className="mt-5 space-y-3 text-[15px] text-white/75">
                <li><Link href="/about" className="hover:text-signal">About MachineGate</Link></li>
                <li><Link href="/#process" className="hover:text-signal">How we work</Link></li>
                <li><Link href="/cases" className="hover:text-signal">Projects</Link></li>
                <li><Link href="/guides" className="hover:text-signal">Buyer guides</Link></li>
                <li><Link href="/contact" className="hover:text-signal">Contact</Link></li>
              </ul>
              <div className="eyebrow mt-10 text-white/45">Office</div>
              <p className="mt-5 text-[15px] leading-relaxed text-white/75">{settings.address}</p>
              <p className="mt-2 text-sm text-white/45">{settings.officeHours}</p>
            </div>
          </div>
        </div>

        <div className="@container mt-24 select-none pb-6" aria-hidden>
          <div className="whitespace-nowrap font-heading text-[17.5cqw] font-semibold leading-[0.8] tracking-[-0.05em] text-white">MachineGate</div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} MachineGate. Sourcing and export services from Qingdao, China. Machines are built by vetted partner manufacturers.</p>
          <div className="flex flex-wrap gap-6">
            {policies.map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} className="hover:text-white">{p.title}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
