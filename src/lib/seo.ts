/**
 * Shared SEO values: the canonical site address and structured-data helpers.
 *
 * www.machinegatechina.com is the canonical host (the apex domain redirects to it).
 * A localhost value left in NEXT_PUBLIC_SITE_URL falls back to the live domain so
 * canonicals, the sitemap and link previews never point at a dev machine.
 */

const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '');
export const SITE_URL =
  envSiteUrl && !/localhost|127\.0\.0\.1/.test(envSiteUrl) ? envSiteUrl : 'https://www.machinegatechina.com';

export const SITE_NAME = 'MachineGate';

/** Absolute URL for a site path ("/equipment" → "https://www.machinegatechina.com/equipment"). */
export function absoluteUrl(path = '/') {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Trim text to a search-snippet length without cutting a word in half. */
export function snippet(text: string | undefined, max = 158) {
  const clean = (text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '')}…`;
}

/** Countries and regions MachineGate sells into. Used in Organization structured data. */
export const AREAS_SERVED = [
  'United States', 'Canada', 'United Kingdom', 'Ireland', 'Germany', 'France', 'Netherlands', 'Belgium',
  'Poland', 'Spain', 'Portugal', 'Italy', 'Sweden', 'Finland', 'Norway', 'Denmark',
  'Australia', 'New Zealand', 'Mexico', 'Brazil', 'Chile', 'Colombia', 'Peru', 'Argentina',
  'United Arab Emirates', 'Saudi Arabia', 'South Africa',
];

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Search titles and descriptions for the built-in product pages. Written around what
 * overseas buyers type ("... from China", "... supplier"), and limited to what the site
 * actually offers: no prices, certificates or delivery promises.
 */
export const categorySeo: Record<string, { title: string; description: string }> = {
  'wood-pallet-machines': {
    title: 'Wood Pallet Machines from China: Nailing Lines, Chippers & Multi-Blade Saws',
    description:
      'Source pallet nailing machines, block presses, wood chippers and multi-blade saws from China. Sized to your output and pallet standard, inspected before shipping.',
  },
  'roll-forming': {
    title: 'Roll Forming Machines from China: Roofing Sheet, Purlin & Deck Lines',
    description:
      'Roofing sheet, step tile, C/Z purlin, stud and floor deck roll forming lines from China, built to your profile drawing and tested with real coil before you pay.',
  },
  'hematology-analyzers': {
    title: 'Hematology Analyzers from China: 3-Part, 5-Part & Veterinary Models',
    description:
      'Automated 3-part and 5-part hematology analyzers, veterinary models and reagents from China for distributors and labs, with registration documents checked first.',
  },
  'biomass-pellet-lines': {
    title: 'Biomass Pellet Lines from China: Wood & Straw Pellet Plants',
    description:
      'Complete biomass pellet plants from China: crushing, drying, pellet mills, cooling and packing, matched to your raw material and inspected before shipping.',
  },
  'poultry-equipment': {
    title: 'Poultry Farming Equipment from China: Layer, Broiler & Duck Cage Systems',
    description:
      'Layer, broiler and duck cage systems with automatic feeding, egg collection, drinking lines, manure removal and climate control, planned around your poultry house.',
  },
  'fiber-laser-cutting': {
    title: 'Fiber Laser Cutting Machines from China: Sheet & Tube Lasers',
    description:
      'Fiber laser cutting machines for sheet metal and tube sourced from China, with laser source, cutting head and machine build verified before shipping.',
  },
  'custom-sourcing': {
    title: 'Industrial Machinery Sourcing in China: Other Equipment on Request',
    description:
      'Need a machine not listed? We find and vet Chinese manufacturers for other industrial equipment, compare quotations and inspect the machine before it ships.',
  },
};

const DEFAULT_OG_IMAGE = { url: '/media/inspection-line.jpg', width: 1920, height: 1440, alt: 'Overseas buyer inspecting a roll forming line in China' };

/**
 * Per-page metadata: canonical URL plus Open Graph / Twitter cards that match the page.
 * Next.js replaces (not merges) the root openGraph object, so every page builds its own.
 * `title` is the bare page title; the root template adds " | MachineGate".
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  imageAlt,
  type = 'website',
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
}) {
  const images = image ? [{ url: image, alt: imageAlt || title }] : [DEFAULT_OG_IMAGE];
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: SITE_NAME, locale: 'en_US', url: path, title: fullTitle, description, images },
    twitter: { card: 'summary_large_image' as const, title: fullTitle, description, images: images.map((i) => i.url) },
  };
}

/** FAQPage structured data. Only use for questions that are also visible on the page. */
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/**
 * Date the built-in page content last changed. Used as <lastmod> for static pages in the
 * sitemap, so search engines only see a new date when content really changed.
 * Bump it when you edit page copy in the code.
 */
export const SITE_CONTENT_UPDATED = '2026-12-18';

/** WebPage-family data (AboutPage, ContactPage, CollectionPage…) tied to the site entities. */
export function webPageSchema({ type = 'WebPage', name, description, path }: { type?: string; name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
  };
}
