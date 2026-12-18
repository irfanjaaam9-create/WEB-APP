import React from 'react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import FloatingContact from '@/components/site/FloatingContact';
import { getPublicSettings, mergeCategories, whatsappHref } from '@/lib/public-data';
import { services } from '@/lib/catalog';
import JsonLd, { siteSchema } from '@/components/seo/JsonLd';
import Analytics from '@/components/seo/Analytics';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getPublicSettings();
  const categories = mergeCategories(settings);

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <JsonLd data={siteSchema(settings)} />
      <Analytics />
      <SiteHeader
        categories={categories.map(({ slug, name, short }) => ({ slug, name, short }))}
        services={services}
        email={settings.contactEmail}
        whatsapp={settings.whatsapp}
        whatsappHref={whatsappHref(settings.whatsapp, 'Hello MachineGate, I have a machinery requirement.')}
      />
      <main className="flex-grow">{children}</main>
      <SiteFooter settings={settings} categories={categories} />
      <FloatingContact whatsapp={whatsappHref(settings.whatsapp, 'Hello MachineGate, I have a machinery requirement.')} email={settings.contactEmail} />
    </div>
  );
}
