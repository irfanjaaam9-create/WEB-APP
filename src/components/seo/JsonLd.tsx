import { AREAS_SERVED, SITE_NAME, SITE_URL, absoluteUrl } from '@/lib/seo';
import type { PublicSettings } from '@/lib/public-data';
import { machineryCategories, services } from '@/lib/catalog';

/** Renders one or more schema.org objects as JSON-LD. "<" is escaped so content can't close the tag. */
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Organization + WebSite data, built only from the public site settings (nothing invented). */
export function siteSchema(settings: PublicSettings) {
  const phone = settings.contactPhone || settings.whatsapp;
  const sameAs = [settings.linkedin, settings.facebook, settings.youtube, settings.instagram].filter((u) => /^https?:\/\//.test(u));

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: settings.companyName || SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl('/logo.png'),
    description:
      'China-based machinery sourcing and export partner in Qingdao. Supplier selection, negotiation, factory verification, inspection and shipping for overseas buyers.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Qingdao',
      addressRegion: 'Shandong',
      addressCountry: 'CN',
      ...(settings.address && !/^qingdao, shandong, china$/i.test(settings.address) ? { streetAddress: settings.address } : {}),
    },
    areaServed: AREAS_SERVED.map((name) => ({ '@type': 'Country', name })),
    knowsLanguage: ['en', 'zh'],
    knowsAbout: [
      'Importing machinery from China',
      ...machineryCategories.map((c) => c.name),
      ...services.map((s) => s.name),
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: settings.contactEmail,
        ...(phone ? { telephone: phone } : {}),
        availableLanguage: ['English', 'Chinese'],
      },
    ],
    ...(sameAs.length ? { sameAs } : {}),
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  };

  return [organization, website];
}
