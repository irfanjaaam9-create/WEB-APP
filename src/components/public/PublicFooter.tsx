import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

interface PublicFooterProps {
  settings: any;
}

export default function PublicFooter({ settings }: PublicFooterProps) {
  const configuredLinks = settings?.footerLinks && settings.footerLinks.length > 0 ? settings.footerLinks : [];
  const policyLinks = (settings?.policyPages || []).map((policy: any) => ({ label: policy.title, href: `/${policy.slug}` }));
  const footerLinks = [...configuredLinks, ...policyLinks.filter((policy: any) => !configuredLinks.some((link: any) => link.href === policy.href))];

  return (
    <footer className="border-t border-stone-200 bg-stone-950 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-3">
              {settings?.logoUrl ? (
                <img src={settings.logoUrl} alt={settings.companyName || 'Company logo'} className="h-10 w-10 object-contain rounded-md border border-white/10 bg-white" />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white text-sm font-black text-stone-900">
                  Z
                </div>
              )}
              <div>
                <div className="text-xl font-black tracking-tight text-white">{settings?.companyName || 'MachineGate'}</div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400">Project Desk</div>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-6 text-stone-400">
              {settings?.companyTagline || 'Evidence before payment. Control before shipment.'}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-white">Company</h3>
            <ul className="space-y-3 text-sm text-stone-400">
              <li><Link href="/about" className="hover:text-white">About MachineGate</Link></li>
              <li><Link href="/cases" className="hover:text-white">Case Studies</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-white">Services</h3>
            <ul className="space-y-3 text-sm text-stone-400">
              <li><Link href="/machinery-risk-review" className="hover:text-white">Machinery Risk Review</Link></li>
              <li><Link href="/factory-verification" className="hover:text-white">Factory Verification</Link></li>
              <li><Link href="/production-monitoring" className="hover:text-white">Production Monitoring</Link></li>
              <li><Link href="/fat-support" className="hover:text-white">FAT Support</Link></li>
              <li><Link href="/loading-supervision" className="hover:text-white">Loading Supervision</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-white">Contact</h3>
            <ul className="space-y-4 text-sm text-stone-400">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-amber-400" />
                <span>{settings?.address || 'Hunan Province, China'}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-amber-400" />
                <span>{settings?.contactPhone || '+86 15307600828'}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-amber-400" />
                <span>{settings?.contactEmail || 'projects@machinegatechina.com'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-stone-800 pt-6 text-xs text-stone-500 md:flex-row md:items-center md:justify-between">
          <p>{settings?.footerText || '© 2026 MachineGate. All rights reserved.'}</p>
          <div className="flex flex-wrap gap-3">
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-white">{link.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
